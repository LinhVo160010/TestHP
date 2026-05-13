import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json([], { status: 200 });

  const supabase = getSupabaseAdmin();
  const { data } = await supabase
    .from('wishlists')
    .select('product_id')
    .eq('user_id', session.user.id);

  return NextResponse.json(data ?? []);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { productId } = await req.json();
  if (!productId) return NextResponse.json({ error: 'productId required' }, { status: 400 });

  const supabase = getSupabaseAdmin();
  await supabase.from('wishlists').upsert(
    { user_id: session.user.id, product_id: productId },
    { onConflict: 'user_id,product_id' }
  );

  return NextResponse.json({ ok: true });
}
