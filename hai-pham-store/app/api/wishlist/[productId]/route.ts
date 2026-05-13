import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { productId } = await params;
  const supabase = getSupabaseAdmin();
  await supabase
    .from('wishlists')
    .delete()
    .eq('user_id', session.user.id)
    .eq('product_id', Number(productId));

  return NextResponse.json({ ok: true });
}
