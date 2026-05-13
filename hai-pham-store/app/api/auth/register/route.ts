import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendVerificationEmail } from '@/lib/email';

function generateCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json();

  if (!name?.trim() || !email?.trim() || !password) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  if (password.length < 8) {
    return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  // Check if already a full member
  const { data: existing } = await supabase
    .from('users')
    .select('id')
    .eq('email', email.trim().toLowerCase())
    .single();

  if (existing) {
    return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
  }

  const password_hash = await bcrypt.hash(password, 12);
  const code = generateCode();
  const expires_at = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 min

  // Upsert pending registration (allows resend)
  const { error: pendingError } = await supabase.from('pending_registrations').upsert(
    {
      email: email.trim().toLowerCase(),
      name: name.trim(),
      password_hash,
      code,
      expires_at,
    },
    { onConflict: 'email' }
  );

  if (pendingError) {
    console.error('[register] pending upsert error:', JSON.stringify(pendingError));
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 });
  }

  try {
    await sendVerificationEmail({ name: name.trim(), email: email.trim().toLowerCase(), code });
  } catch (err) {
    console.error('[register] email send error:', err);
    return NextResponse.json({ error: 'Failed to send verification email. Please try again.' }, { status: 500 });
  }

  return NextResponse.json({ pending: true });
}
