// POST /api/lead: validates a form and emails it to the EcomBigBull inbox through Gmail.
// Needs one environment variable in Netlify: GMAIL_APP_PASSWORD (a Google "app password" for GMAIL_USER).
import nodemailer from 'nodemailer';
import email from '../lib/email.cjs';

export const config = {
  path: '/api/lead',
  // Netlify blocks an address that sends more than 6 forms in a minute.
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export default async (req) => {
  if (req.method !== 'POST') return reply(405, { error: 'method' });

  const origin = req.headers.get('origin');
  if (origin) {
    let host = '';
    try { host = new URL(origin).host; } catch { /* handled below */ }
    if (host !== new URL(req.url).host && host !== req.headers.get('host')) return reply(403, { error: 'origin' });
  }

  let body = null;
  try {
    const raw = await req.text();
    if (raw.length <= 20000) body = JSON.parse(raw);
  } catch { /* handled below */ }
  if (!body || typeof body !== 'object') return reply(400, { error: 'body' });

  // Hidden field people never see. Bots fill it in: answer OK and send nothing.
  if (body.company_fax) return reply(200, { ok: true });

  const data = email.clean(body);
  const missing = ['name', 'email'].filter((k) => !data[k]);
  if (data.email && !/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(data.email)) missing.push('email');
  if (missing.length) return reply(400, { error: 'fields', fields: missing });

  const pass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s/g, '');
  if (!pass) {
    console.error('Lead not emailed: GMAIL_APP_PASSWORD is not set');
    return reply(503, { error: 'not_configured' });
  }

  const user = process.env.GMAIL_USER || 'ecombigbull192@gmail.com';
  try {
    const transport = nodemailer.createTransport({
      service: 'gmail', auth: { user, pass },
      connectionTimeout: 7000, greetingTimeout: 7000, socketTimeout: 8000
    });
    await transport.sendMail({
      from: { name: 'EcomBigBull Website', address: user },
      to: process.env.LEAD_TO || 'ecombigbull192@gmail.com',
      replyTo: { name: data.name, address: data.email },
      ...email.build(body.type === 'booking' ? 'booking' : 'contact', data)
    });
    return reply(200, { ok: true });
  } catch (err) {
    console.error('Lead email failed:', err.code || err.message);
    return reply(502, { error: 'send' });
  }
};
