import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getStripe } from '@/lib/stripe';
import { getSupabaseAdmin } from '@/lib/supabase';
import type { CartItem } from '@/lib/cart';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Please log in to checkout.' }, { status: 401 });
  }

  const { items }: { items: CartItem[] } = await req.json();
  if (!items?.length) {
    return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
  }

  const totalCents = items.reduce((sum, i) => sum + i.price * i.quantity * 100, 0);
  const baseUrl = process.env.NEXTAUTH_URL ?? 'http://localhost:3000';

  // Create Stripe checkout session first
  const checkoutSession = await getStripe().checkout.sessions.create({
    mode: 'payment',
    customer_email: session.user.email ?? undefined,
    line_items: items.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: { name: item.name, description: item.category },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    })),
    metadata: { user_id: session.user.id },
    success_url: `${baseUrl}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/cart`,
  });

  // Persist pending order
  const supabase = getSupabaseAdmin();
  const { data: order } = await supabase
    .from('orders')
    .insert({
      user_id: session.user.id,
      stripe_session_id: checkoutSession.id,
      status: 'pending',
      total_cents: totalCents,
    })
    .select('id')
    .single();

  if (order) {
    await supabase.from('order_items').insert(
      items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        price_cents: item.price * 100,
        quantity: item.quantity,
      }))
    );
  }

  return NextResponse.json({ url: checkoutSession.url });
}
