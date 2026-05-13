import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  const supabase = getSupabaseAdmin();

  const { data } = await supabase
    .from('reviews')
    .select('id, rating, comment, created_at, users(name)')
    .eq('product_id', Number(productId))
    .order('created_at', { ascending: false });

  return NextResponse.json(data ?? []);
}
