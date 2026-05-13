import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendWelcomeEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  const { email, code } = await req.json();

  if (!email?.trim() || !code?.trim()) {
    return NextResponse.json({ error: 'Email and code are required.' }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  const { data: pending } = await supabase
    .from('pending_registrations')
    .select('name, password_hash, code, expires_at')
    .eq('email', email.trim().toLowerCase())
    .single();

  if (!pending) {
    return NextResponse.json({ error: 'No pending registration found. Please register again.' }, { status: 404 });
  }

  if (new Date(pending.expires_at) < new Date()) {
    await supabase.from('pending_registrations').delete().eq('email', email.trim().toLowerCase());
    return NextResponse.json({ error: 'Code has expired. Please register again.' }, { status: 410 });
  }

  if (pending.code !== code.trim()) {
    return NextResponse.json({ error: 'Incorrect code. Please try again.' }, { status: 400 });
  }

  // Create the actual user
  const { error: insertError } = await supabase.from('users').insert({
    name: pending.name,
    email: email.trim().toLowerCase(),
    password_hash: pending.password_hash,
  });

  if (insertError) {
    if (insertError.code === '23505') {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }
    console.error('[verify] insert error:', JSON.stringify(insertError));
    return NextResponse.json({ error: 'Account creation failed. Please try again.' }, { status: 500 });
  }

  // Clean up pending entry
  await supabase.from('pending_registrations').delete().eq('email', email.trim().toLowerCase());

  // Send welcome email (non-blocking)
  sendWelcomeEmail({ name: pending.name, email: email.trim().toLowerCase() }).catch(() => {});

  return NextResponse.json({ success: true });
}
