// Builds the branded lead email. Table layout and inline styles only: Gmail and Outlook ignore modern CSS.
const SITE = process.env.URL || 'https://ecombigbull.com';

// Every field the forms may send. Anything not listed here is dropped.
const SECTIONS = [
  ['Contact', [
    ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone / WhatsApp'],
    ['contact_method', 'Best way to reach them'], ['country', 'Based in']
  ]],
  ['The business', [
    ['brand', 'Brand or company'], ['website', 'Website or store link'], ['category', 'Product category'],
    ['stage', 'Stage'], ['sku_count', 'Number of products'], ['revenue', 'Monthly revenue'], ['ad_budget', 'Monthly ad budget']
  ]],
  ['What they need', [
    ['selling_on', 'Selling on now'], ['platforms', 'Platforms wanted'], ['services', 'Help needed with'],
    ['timeline', 'Wants to start'], ['challenge', 'Biggest challenge'], ['message', 'In their words']
  ]],
  ['Call request', [
    ['date', 'Preferred date'], ['time', 'Preferred time'], ['timezone', 'Their timezone']
  ]],
  ['Source', [['heard', 'Heard about us from'], ['page', 'Sent from page']]]
];

const LONG = new Set(['message', 'challenge']);
const PILLS = new Set(['selling_on', 'platforms', 'services']);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FONT = "font-family:Manrope,'Segoe UI',Helvetica,Arial,sans-serif;";
const HEAD = "font-family:Sora,'Segoe UI',Helvetica,Arial,sans-serif;";

// Keep only known fields, as trimmed strings (or short lists of strings).
function clean(input) {
  const out = {};
  for (const [, fields] of SECTIONS) {
    for (const [key] of fields) {
      let v = input[key];
      if (Array.isArray(v)) v = v.slice(0, 15).map((x) => String(x).trim().slice(0, 80)).filter(Boolean);
      else if (v !== undefined && v !== null) {
        v = String(v).trim().slice(0, LONG.has(key) ? 3000 : 200);
        if (!LONG.has(key)) v = v.replace(/[\r\n]+/g, ' ');
        if (v && PILLS.has(key)) v = [v];
      }
      if (v && v.length) out[key] = v;
    }
  }
  return out;
}

function button(href, label, bg, color) {
  return `<td style="padding:0 8px 8px 0"><a href="${esc(href)}" style="${FONT}display:inline-block;background:${bg};color:${color};font-size:14px;font-weight:700;text-decoration:none;padding:13px 22px;border-radius:999px">${label}</a></td>`;
}

function value(key, v) {
  if (PILLS.has(key)) {
    return v.map((x) => `<span style="display:inline-block;background:#DCE9FF;color:#0A3FB0;font-size:13px;font-weight:700;padding:5px 12px;border-radius:999px;margin:0 6px 6px 0">${esc(x)}</span>`).join('');
  }
  if (key === 'email') return `<a href="mailto:${esc(v)}" style="color:#0A4CD8;font-weight:700">${esc(v)}</a>`;
  if (key === 'website' && /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v)) {
    return `<a href="${esc(/^https?:/i.test(v) ? v : 'https://' + v)}" style="color:#0A4CD8;font-weight:700">${esc(v)}</a>`;
  }
  return esc(v).replace(/\n/g, '<br>');
}

function build(type, data) {
  const booking = type === 'booking';
  const kind = booking ? 'Strategy call request' : 'New project enquiry';
  const who = data.brand ? `${data.name}, ${data.brand}` : data.name;
  const subject = `${kind}: ${who}`;
  const first = data.name.split(/\s+/)[0];
  const digits = (data.phone || '').replace(/\D/g, '');
  const reply = `mailto:${data.email}?subject=${encodeURIComponent('Your EcomBigBull ' + (booking ? 'strategy call' : 'enquiry'))}`;

  const sections = SECTIONS.map(([title, fields]) => {
    const rows = fields.filter(([k]) => data[k]);
    if (!rows.length) return '';
    return `<tr><td class="px" style="padding:26px 36px 0">
<div style="${HEAD}font-size:17px;font-weight:700;color:#0B1122;padding-bottom:10px;border-bottom:2px solid #0B5CF8">${title}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows.map(([k, label]) => LONG.has(k)
    ? `<tr><td colspan="2" style="${FONT}padding:14px 0 4px;font-size:13px;color:#566073">${label}</td></tr><tr><td colspan="2" style="${FONT}padding:14px 16px;background:#F1F5FE;border-radius:10px;font-size:15px;line-height:1.6;color:#0B1122">${value(k, data[k])}</td></tr>`
    : `<tr><td width="38%" valign="top" style="${FONT}padding:12px 12px 12px 0;font-size:13px;line-height:1.5;color:#566073;border-bottom:1px solid #E8EDF7">${label}</td><td valign="top" style="${FONT}padding:12px 0;font-size:15px;line-height:1.5;font-weight:600;color:#0B1122;border-bottom:1px solid #E8EDF7">${value(k, data[k])}</td></tr>`).join('')}</table></td></tr>`;
  }).join('');

  const when = booking && data.date ? `<div style="${FONT}font-size:15px;color:#DCE9FF;padding-top:10px">Asked for <strong style="color:#FFFFFF">${esc(data.date)}${data.time ? ', ' + esc(data.time) : ''}</strong></div>` : '';

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title>
<style>@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Sora:wght@700;800&display=swap');@media(max-width:480px){.px{padding-left:20px!important;padding-right:20px!important}}</style></head>
<body style="margin:0;padding:0;background:#E8EDF7">
<div style="display:none;max-height:0;overflow:hidden">${esc([data.stage, data.revenue, (data.services || []).join(', ')].filter(Boolean).join(' | '))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#E8EDF7"><tr><td align="center" style="padding:24px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FFFFFF;border-radius:16px;overflow:hidden">
<tr><td class="px" bgcolor="#080D1A" style="background:#080D1A;padding:26px 36px"><img src="${SITE}/assets/email-logo.png" width="210" alt="EcomBigBull" style="display:block;border:0;width:210px;height:auto;color:#FFFFFF;${HEAD}font-size:20px;font-weight:800"></td></tr>
<tr><td class="px" bgcolor="#0B5CF8" style="background:#0B5CF8;background-image:linear-gradient(135deg,#0B5CF8,#0A3FB0);padding:30px 36px">
<div style="${FONT}font-size:14px;font-weight:700;color:#DCE9FF">${kind}</div>
<div style="${HEAD}font-size:28px;line-height:1.2;font-weight:800;color:#FFFFFF;padding-top:6px">${esc(who)}</div>${when}</td></tr>
<tr><td class="px" style="padding:24px 36px 0"><table role="presentation" cellpadding="0" cellspacing="0"><tr>${button(reply, `Reply to ${esc(first)}`, '#0B5CF8', '#FFFFFF')}${digits.length >= 8 ? button(`https://wa.me/${digits}`, 'WhatsApp', '#25D366', '#05230F') + button(`tel:+${digits}`, 'Call', '#0F1728', '#FFFFFF') : ''}</tr></table></td></tr>
${sections}
<tr><td class="px" style="padding:30px 36px 32px"><div style="${FONT}font-size:13px;line-height:1.6;color:#566073">The visitor was told to expect an answer within one business day.<br>Replying to this email goes straight to ${esc(data.email)}.</div></td></tr>
<tr><td class="px" bgcolor="#080D1A" style="background:#080D1A;padding:20px 36px;${FONT}font-size:13px;color:#B4BFD6">We Build. We Manage. <strong style="color:#60A5FA">You Grow.</strong></td></tr>
</table></td></tr></table></body></html>`;

  const text = [subject, ''].concat(...SECTIONS.map(([title, fields]) => {
    const rows = fields.filter(([k]) => data[k]);
    return rows.length ? [title.toUpperCase(), ...rows.map(([k, l]) => `${l}: ${Array.isArray(data[k]) ? data[k].join(', ') : data[k]}`), ''] : [];
  })).join('\n');

  return { subject, html, text };
}

module.exports = { clean, build };
