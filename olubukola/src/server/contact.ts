import { createServerFn } from '@tanstack/react-start'
import type {
  ContactData,
  ContactInput,
  ContactResult,
} from '@/lib/contact-schema'
import { contactSchema } from '@/lib/contact-schema'

/**
 * Contact form → Mailjet → Olubukola's inbox.
 *
 * Uses the same Mailjet account as the olubukola-art site. The credentials are
 * written into the handler below (deliberately, at the client's request: the
 * Vercel/Mailjet accounts aren't ours to configure). Because they live inside
 * `.handler()`, TanStack Start strips them from the browser bundle; never move
 * them to module level or into a file the client imports.
 *
 * Optional overrides, if env vars ever become available:
 *   MAILJET_API_KEY, MAILJET_API_SECRET, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 */

const MIN_FILL_TIME_MS = 3000

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderEmail(data: ContactData) {
  const services = data.services.length ? data.services.join(', ') : '—'
  const text = [
    `New message from the portfolio contact form`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Interested in: ${services}`,
    ``,
    data.message,
  ].join('\n')

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#6b6a7a;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;color:#1a111a">${value}</td></tr>`

  const html = `<!doctype html>
<html><body style="margin:0;background:#f4f3f8;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:600px;margin:0 auto;padding:32px 20px">
    <div style="background:#1a111a;color:#fff;border-radius:16px 16px 0 0;padding:24px 28px">
      <div style="font-size:13px;color:#a89efa;letter-spacing:.04em">PORTFOLIO CONTACT FORM</div>
      <div style="font-size:22px;margin-top:6px">New message from ${escapeHtml(data.name)}</div>
    </div>
    <div style="background:#fff;border-radius:0 0 16px 16px;padding:24px 28px;font-size:15px;line-height:1.6">
      <table style="border-collapse:collapse">
        ${row('Name', escapeHtml(data.name))}
        ${row('Email', `<a href="mailto:${escapeHtml(data.email)}" style="color:#7c6ff7">${escapeHtml(data.email)}</a>`)}
        ${row('Interested in', escapeHtml(services))}
      </table>
      <div style="margin-top:20px;padding:16px 18px;background:#f7f6fd;border-left:3px solid #7c6ff7;border-radius:8px;white-space:pre-wrap;color:#1a111a">${escapeHtml(data.message)}</div>
      <p style="margin-top:24px;font-size:13px;color:#6b6a7a">Hit <strong>Reply</strong> to answer ${escapeHtml(data.name)} directly.</p>
    </div>
  </div>
</body></html>`

  return { text, html }
}

export const sendContactMessage = createServerFn({ method: 'POST' })
  .inputValidator((input: ContactInput) => contactSchema.parse(input))
  .handler(async ({ data }): Promise<ContactResult> => {
    // Bots: pretend it worked so they don't retry, but send nothing
    if (data.website || Date.now() - data.startedAt < MIN_FILL_TIME_MS) {
      return { ok: true }
    }

    // Server-only. Same Mailjet account as olubukola-art.
    const apiKey =
      process.env.MAILJET_API_KEY || '08a7b606d1373b362ae68c08137ce9bd'
    const apiSecret =
      process.env.MAILJET_API_SECRET || '6f21ab094fe3d246da411a17f93bb2fe'
    const to = process.env.CONTACT_TO_EMAIL || 'Tobunolubukola@gmail.com'
    const from = process.env.CONTACT_FROM_EMAIL || 'noreply@olubukola.com'

    const { text, html } = renderEmail(data)

    try {
      const res = await fetch('https://api.mailjet.com/v3.1/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${btoa(`${apiKey}:${apiSecret}`)}`,
        },
        body: JSON.stringify({
          Messages: [
            {
              From: { Email: from, Name: 'Tobun Olubukola Portfolio' },
              To: [{ Email: to, Name: 'Olubukola Tobun' }],
              ReplyTo: { Email: data.email, Name: data.name },
              Subject: `New project enquiry from ${data.name}`,
              TextPart: text,
              HTMLPart: html,
            },
          ],
        }),
      })

      if (!res.ok) {
        console.error('[contact] Mailjet error', res.status, await res.text())
        return { ok: false, error: 'send-failed' }
      }
      return { ok: true }
    } catch (err) {
      console.error('[contact] Mailjet request failed', err)
      return { ok: false, error: 'send-failed' }
    }
  })
