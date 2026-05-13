import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { getSupabaseAdmin } from '@/lib/supabase';
import type Stripe from 'stripe';

const POINTS_PER_DOLLAR = 1;

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature');

  if (!sig) {
    return NextResponse.json({ error: 'Missing stripe-signature header.' }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const supabase = getSupabaseAdmin();

    // Mark order paid and fetch order details
    const { data: order } = await supabase
      .from('orders')
      .update({ status: 'paid' })
      .eq('stripe_session_id', session.id)
      .select('user_id, total_cents')
      .single();

    // Award membership points (1 point per dollar)
    if (order?.user_id && order?.total_cents) {
      const pointsEarned = Math.floor(order.total_cents / 100) * POINTS_PER_DOLLAR;

      const { data: user } = await supabase
        .from('users')
        .select('points, membership_tier')
        .eq('id', order.user_id)
        .single();

      if (user) {
        const newPoints = (user.points ?? 0) + pointsEarned;
        const newTier =
          newPoints >= 1500 ? 'gold' :
          newPoints >= 500 ? 'silver' :
          'bronze';

        await supabase
          .from('users')
          .update({ points: newPoints, membership_tier: newTier })
          .eq('id', order.user_id);
      }
    }
  }

  return NextResponse.json({ received: true });
}
