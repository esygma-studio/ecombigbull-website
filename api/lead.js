// POST /api/lead: validates a form and emails it to the EcomBigBull inbox through Gmail.
// Needs one environment variable in Vercel: GMAIL_APP_PASSWORD (a Google "app password" for GMAIL_USER).
const nodemailer = require('nodemailer');
const { clean, build } = require('./_email');

const INBOX = process.env.LEAD_TO || 'ecombigbull192@gmail.com';
const USER = process.env.GMAIL_USER || 'ecombigbull192@gmail.com';

// Light per-instance limit: enough to stop a stuck button or a simple script.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);
  recent.push(now);
  if (hits.size > 2000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 6;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }

  const origin = req.headers.origin;
  if (origin) {
    let host = '';
    try { host = new URL(origin).host; } catch (e) { /* handled below */ }
    if (host !== req.headers.host) return res.status(403).json({ error: 'origin' });
  }

  let body;
  try { body = req.body; } catch (e) { body = null; }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'body' });

  // Hidden field people never see. Bots fill it in: answer OK and send nothing.
  if (body.company_fax) return res.status(200).json({ ok: true });

  const data = clean(body);
  const missing = ['name', 'email'].filter((k) => !data[k]);
  if (data.email && !/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(data.email)) missing.push('email');
  if (missing.length) return res.status(400).json({ error: 'fields', fields: missing });

  if (limited(String(req.headers['x-forwarded-for'] || '').split(',')[0])) return res.status(429).json({ error: 'rate' });

  if (!process.env.GMAIL_APP_PASSWORD) {
    console.error('Lead not emailed: GMAIL_APP_PASSWORD is not set');
    return res.status(503).json({ error: 'not_configured' });
  }

  const mail = build(body.type === 'booking' ? 'booking' : 'contact', data);
  try {
    const transport = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: USER, pass: process.env.GMAIL_APP_PASSWORD.replace(/\s/g, '') },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000
    });
    await transport.sendMail({
      from: { name: 'EcomBigBull Website', address: USER },
      to: INBOX,
      replyTo: { name: data.name, address: data.email },
      ...mail
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Lead email failed:', err.code || err.message);
    return res.status(502).json({ error: 'send' });
  }
};
