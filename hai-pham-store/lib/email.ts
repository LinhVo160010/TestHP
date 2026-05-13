import { Resend } from 'resend';

let _resend: Resend | null = null;

function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}

export async function sendVerificationEmail({ name, email, code }: { name: string; email: string; code: string }) {
  const resend = getResend();
  if (!resend) throw new Error('RESEND_API_KEY is not configured.');

  const fromDomain = process.env.EMAIL_FROM ?? 'Hai Pham <onboarding@resend.dev>';

  await resend.emails.send({
    from: fromDomain,
    to: email,
    subject: `${code} — Your Hai Pham verification code`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 480px; margin: 0 auto; color: #1C1C1E;">
        <div style="background: #1C1C1E; padding: 32px; text-align: center;">
          <h1 style="color: #C9A84C; font-size: 22px; letter-spacing: 6px; margin: 0;">HAI PHAM</h1>
        </div>
        <div style="padding: 40px 32px; text-align: center;">
          <p style="color: #555; margin-bottom: 8px;">Hello ${name},</p>
          <p style="color: #555; margin-bottom: 32px;">Enter this code to verify your email address:</p>
          <div style="display: inline-block; background: #F8F5F0; border: 1px solid #e0d9cf; padding: 20px 40px; margin-bottom: 32px;">
            <span style="font-family: 'Courier New', monospace; font-size: 36px; font-weight: bold; letter-spacing: 10px; color: #1C1C1E;">${code}</span>
          </div>
          <p style="color: #aaa; font-size: 13px;">This code expires in 10 minutes.</p>
        </div>
        <div style="border-top: 1px solid #eee; padding: 24px 32px; text-align: center;">
          <p style="color: #aaa; font-size: 12px; font-family: system-ui, sans-serif; margin: 0;">If you did not request this, please ignore this email.</p>
        </div>
      </div>
    `,
  });
}

export async function sendWelcomeEmail({ name, email }: { name: string; email: string }) {
  const resend = getResend();
  if (!resend) return;

  const fromDomain = process.env.EMAIL_FROM ?? 'Hai Pham <onboarding@resend.dev>';

  await resend.emails.send({
    from: fromDomain,
    to: email,
    subject: 'Welcome to Hai Pham — Your membership awaits',
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #1C1C1E;">
        <div style="background: #1C1C1E; padding: 32px; text-align: center;">
          <h1 style="color: #C9A84C; font-size: 24px; letter-spacing: 6px; margin: 0; font-family: Georgia, serif;">HAI PHAM</h1>
        </div>
        <div style="padding: 40px 32px;">
          <p style="font-size: 18px; margin-bottom: 8px;">Dear ${name},</p>
          <p style="color: #555; line-height: 1.7; margin-bottom: 24px;">
            Welcome to the Hai Pham family. You have been enrolled as a <strong>Bronze Member</strong> — the beginning of a journey toward refined menswear.
          </p>
          <p style="color: #555; line-height: 1.7; margin-bottom: 32px;">
            Earn points with every purchase. At 500 points you become a Silver Member; at 1,500 points, Gold — unlocking exclusive collections, priority support, and complimentary express shipping.
          </p>
          <a href="${process.env.NEXTAUTH_URL ?? 'https://hai-pham-store.vercel.app'}/products"
             style="display: inline-block; background: #C9A84C; color: #1C1C1E; text-decoration: none; padding: 14px 32px; font-size: 11px; letter-spacing: 3px; font-family: system-ui, sans-serif; font-weight: 600; text-transform: uppercase;">
            Explore the Collection
          </a>
        </div>
        <div style="border-top: 1px solid #eee; padding: 24px 32px; text-align: center;">
          <p style="color: #aaa; font-size: 12px; font-family: system-ui, sans-serif; margin: 0;">
            © 2026 Hai Pham. All rights reserved.
          </p>
        </div>
      </div>
    `,
  });
}
