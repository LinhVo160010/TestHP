import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { productId, rating, comment } = await req.json();
  if (!productId || !rating || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'Invalid review data.' }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  const { error } = await supabase.from('reviews').upsert(
    {
      user_id: session.user.id,
      product_id: productId,
      rating,
      comment: comment?.trim() ?? '',
    },
    { onConflict: 'user_id,product_id' }
  );

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
