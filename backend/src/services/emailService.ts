import nodemailer, { type Transporter } from 'nodemailer';
import { env, isSmtpConfigured } from '../config/env';

let cachedTransporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (!isSmtpConfigured) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return cachedTransporter;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendPasswordResetEmail(
  toEmail: string,
  name: string,
  resetUrl: string
): Promise<{ delivered: boolean }> {
  const safeName = escapeHtml(name);
  const transporter = getTransporter();

  if (!transporter) {
    if (!env.isProduction) {
      console.log('\n[Auth] Password reset requested (SMTP not configured in dev)');
      console.log(`[Auth] Recipient: ${toEmail}`);
      console.log(`[Auth] Reset link: ${resetUrl}\n`);
    } else {
      console.warn(
        `[Auth] SMTP is not configured; cannot deliver password reset email to ${toEmail}.`
      );
    }
    return { delivered: false };
  }

  await transporter.sendMail({
    from: env.smtp.from,
    to: toEmail,
    subject: 'Reset your IPL Arena password',
    text: [
      `Hi ${name},`,
      '',
      'We received a request to reset your IPL Arena password.',
      `Open this link within 1 hour to choose a new password: ${resetUrl}`,
      '',
      'If you did not request this, you can safely ignore this email.',
    ].join('\n'),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;padding:32px;background:#080B14;color:#F8FAFC;border-radius:16px;">
        <h2 style="margin:0 0 12px;font-size:22px;color:#FFFFFF;">Reset your password</h2>
        <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#CBD5E1;">
          Hi ${safeName}, we received a request to reset the password for your IPL Arena account.
        </p>
        <a href="${resetUrl}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:linear-gradient(90deg,#8B5CF6,#00D4FF);color:#080B14;font-weight:700;font-size:13px;text-decoration:none;">
          Set New Password
        </a>
        <p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#94A3B8;">
          This link expires in 1 hour. If you didn’t ask to reset your password, you can ignore this message.
        </p>
      </div>
    `,
  });

  return { delivered: true };
}
