import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

const SERVICE_LABELS: Record<string, string> = {
  'digital-launch': 'Digital Launch',
  'product-discovery-development': 'Product Discovery & Development',
  'knowledge-products-systems': 'Knowledge Products & Systems',
  research: 'Research only',
  'not-sure': 'Not sure yet',
}

function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function str(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/**
 * Website enquiry endpoint.
 * Success (200 { success: true }) means the enquiry was saved. Email
 * notifications are best-effort and never turn a saved enquiry into an error,
 * so the visitor is not asked to resend something we already have.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please refresh the page and try again.' }, { status: 400 })
  }

  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (str(body.company_url, 200)) return NextResponse.json({ success: true })

  // Accept a single "name" field (new form) or first/last name (older clients).
  const fullName = str(body.name, 120) || [str(body.first_name, 60), str(body.last_name, 60)].filter(Boolean).join(' ')
  const [firstName, ...rest] = fullName.split(/\s+/)
  const lastName = rest.join(' ')
  const email = str(body.email, 200)
  const message = str(body.message, 5000)
  const serviceKey = str(body.service, 60)
  const service = SERVICE_LABELS[serviceKey] || serviceKey
  const website = str(body.website, 300)
  const timing = str(body.timing, 60)
  const budget = str(body.budget, 60)
  const inquiryType = str(body.inquiry_type, 60) || 'website_enquiry'

  if (!fullName || !email || !message) {
    return NextResponse.json({ error: 'Please fill in your name, email and project description.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !supabaseKey) {
    console.error('Contact form: Supabase is not configured')
    return NextResponse.json({ error: 'Our enquiry system is temporarily unavailable.' }, { status: 503 })
  }

  // Optional details are kept with the message so no database change is needed.
  const extras = [website && `Website: ${website}`, timing && `Timing: ${timing}`, budget && `Budget: ${budget}`].filter(Boolean)
  const storedMessage = extras.length ? `${message}\n\n---\n${extras.join('\n')}` : message

  const supabase = createClient(supabaseUrl, supabaseKey)
  const { error: dbError } = await supabase.from('enquiries').insert([{
    first_name: firstName,
    last_name: lastName,
    email,
    phone: str(body.phone, 40) || null,
    organization: str(body.organization, 200) || null,
    inquiry_type: inquiryType,
    service,
    message: storedMessage,
    newsletter_opt: body.newsletter_opt === true,
  }])

  if (dbError) {
    console.error('Contact form: insert failed', dbError.message)
    return NextResponse.json({ error: 'We couldn’t save your enquiry.' }, { status: 500 })
  }

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const rows = [
      ['Name', esc(fullName)],
      ['Email', `<a href="mailto:${esc(email)}">${esc(email)}</a>`],
      ['Project type', esc(service || 'Not specified')],
      ['Website', esc(website || '—')],
      ['Timing', esc(timing || '—')],
      ['Budget', esc(budget || '—')],
      ['Received', `${esc(new Date().toLocaleString('en-GB', { timeZone: 'Africa/Lagos' }))} WAT`],
    ].map(([k, v]) => `<tr><td style="padding:8px 0;color:#6b7280;font-size:13px;width:130px;vertical-align:top">${k}</td><td style="padding:8px 0;font-size:14px;color:#111">${v}</td></tr>`).join('')

    const results = await Promise.allSettled([
      resend.emails.send({
        from: 'Ryters Spot <noreply@theryters.com>',
        to: process.env.ADMIN_EMAIL || 'jonathan@theryters.com',
        replyTo: email,
        subject: `New enquiry: ${fullName} (${service || 'General'})`,
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#fff;border:1px solid #e5e7eb;border-radius:12px">
<h2 style="color:#1B4332;margin:0 0 16px">New website enquiry</h2>
<table style="width:100%;border-collapse:collapse">${rows}</table>
<p style="margin:20px 0 6px;font-size:13px;font-weight:700;color:#374151">Message</p>
<p style="margin:0;font-size:14px;line-height:1.7;white-space:pre-wrap;color:#374151">${esc(message)}</p></div>`,
      }),
      resend.emails.send({
        from: 'Ryters Spot <noreply@theryters.com>',
        to: email,
        subject: 'We’ve received your enquiry',
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#fff;border:1px solid #e5e7eb;border-radius:12px">
<h1 style="color:#1B4332;font-size:22px;margin:0 0 12px">Thanks, ${esc(firstName)}.</h1>
<p style="font-size:15px;line-height:1.7;color:#374151">We’ve received your enquiry and will reply within one working day. If anything is urgent, reply to this email.</p>
<p style="margin:20px 0 6px;font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase">Your message</p>
<p style="margin:0;font-size:14px;line-height:1.7;white-space:pre-wrap;color:#374151">${esc(message)}</p>
<p style="margin-top:28px;font-size:12px;color:#9ca3af">Ryters Spot · <a href="https://theryters.com" style="color:#1B4332">theryters.com</a></p></div>`,
      }),
    ])
    results.forEach((r, i) => {
      if (r.status === 'rejected') console.error(`Contact form: email ${i === 0 ? 'admin' : 'auto-reply'} failed`, r.reason)
    })
  }

  return NextResponse.json({ success: true })
}
