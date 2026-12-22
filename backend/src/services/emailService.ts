import nodemailer, { type Transporter } from 'nodemailer';
import { env, isBrevoConfigured, isSmtpConfigured } from '../config/env';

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
  const subject = 'Reset your IPL Arena password';
  const textContent = [
    `Hi ${name},`,
    '',
    'We received a request to reset your IPL Arena password.',
    `Open this link within 1 hour to choose a new password: ${resetUrl}`,
    '',
    'If you did not request this, you can safely ignore this email.',
  ].join('\n');

  const htmlContent = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;padding:32px;background:#080B14;color:#F8FAFC;border-radius:16px;border:1px solid #1E293B;">
        <h2 style="margin:0 0 12px;font-size:22px;color:#FFFFFF;">Reset your password</h2>
        <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#CBD5E1;">
          Hi ${safeName}, we received a request to reset the password for your IPL Arena account.
        </p>
        <a href="${resetUrl}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#F1F0E8;color:#101522;font-weight:700;font-size:13px;text-decoration:none;letter-spacing:0.06em;text-transform:uppercase;">
          Set New Password
        </a>
        <p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#94A3B8;">
          This link expires in 1 hour. If you didn’t ask to reset your password, you can ignore this message.
        </p>
      </div>
    `;

  // Prefer Brevo HTTPS API (works on Render free tier where outbound SMTP ports are blocked)
  if (isBrevoConfigured) {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': env.brevo.apiKey,
      },
      body: JSON.stringify({
        sender: {
          name: env.brevo.senderName,
          email: env.brevo.senderEmail,
        },
        to: [{ email: toEmail, name }],
        subject,
        htmlContent,
        textContent,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(
        `[Auth] Brevo API failed (${response.status}) sending reset email to ${toEmail}: ${errorText}`
      );
      return { delivered: false };
    }

    return { delivered: true };
  }

  const transporter = getTransporter();

  if (!transporter) {
    if (!env.isProduction) {
      console.log('\n[Auth] Password reset requested (email provider not configured in dev)');
      console.log(`[Auth] Recipient: ${toEmail}`);
      console.log(`[Auth] Reset link: ${resetUrl}\n`);
    } else {
      console.warn(
        `[Auth] No email provider is configured; cannot deliver password reset email to ${toEmail}.`
      );
    }
    return { delivered: false };
  }

  await transporter.sendMail({
    from: env.smtp.from,
    to: toEmail,
    subject,
    text: textContent,
    html: htmlContent,
  });

  return { delivered: true };
}
