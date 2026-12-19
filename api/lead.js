// POST /api/lead : takes a form submission from the site, emails it to the studio, and sends the sender a short confirmation.
// Needs RESEND_API_KEY in the Vercel project. Optional: LEAD_TO, LEAD_FROM.
const ALLOWED_HOSTS = /^(www\.)?alternoon\.com$|^alternoon-site(-[a-z0-9-]+)?\.vercel\.app$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v, max) => String(v == null ? '' : v).replace(/\u0000/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  let origin = '';
  try { origin = new URL(req.headers.origin || req.headers.referer || '').hostname; } catch (e) {}
  if (!ALLOWED_HOSTS.test(origin)) return res.status(403).json({ ok: false, error: 'forbidden' });

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, error: 'bad_request' });

  // Bots: a filled hidden field, or a form sent faster than a person can type it. Answer ok, send nothing.
  if (clean(b.website, 200) || Number(b.elapsed) < 2500) return res.status(200).json({ ok: true });

  const form = oneLine(b.form, 60) || 'Website';
  const name = oneLine(b.name, 120);
  const email = oneLine(b.email, 200);
  const domain = oneLine(b.domain, 300);
  const message = clean(b.message, 5000);
  const page = oneLine(b.page, 300);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign']
    .map((k) => [k, oneLine(b[k], 120)]).filter((p) => p[1]);

  if (!EMAIL.test(email)) return res.status(422).json({ ok: false, error: 'invalid_email' });

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ ok: false, error: 'not_configured' });

  const lines = [
    `Form: ${form}`,
    name && `Name: ${name}`,
    `Email: ${email}`,
    domain && `Company domain: ${domain}`,
    '',
    message && 'Message:',
    message,
    '',
    page && `Page: ${page}`,
    ...utm.map((p) => `${p[0]}: ${p[1]}`),
  ].filter((l) => typeof l === 'string');

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_FROM || 'alternoon web <web@alternoon.com>',
      to: [process.env.LEAD_TO || 'info@alternoon.com'],
      reply_to: email,
      subject: `${form}: ${name || domain || email}`,
      text: lines.join('\n'),
    }),
  });

  if (!r.ok) {
    console.error('resend_failed', r.status, (await r.text()).slice(0, 500));
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }

  // Confirmation to the person who wrote. Fixed wording, so the form cannot be used to send someone arbitrary text.
  // A failure here never fails the lead: the studio already has the message.
  try {
    const es = /^\/es(\/|$)/.test(page);
    const first = name.split(/\s+/)[0] || '';
    const safe = /^[\p{L}][\p{L}'’.-]{0,39}$/u.test(first) ? first : '';
    const text = es
      ? [`Hola${safe ? ', ' + safe : ''}:`, '', 'Tu mensaje nos ha llegado. Uno de los dos fundadores te responderá por email en un día laborable para agendar la llamada.', '', 'Si es urgente, escríbenos a info@alternoon.com.', '', 'alternoon']
      : [`Hi${safe ? ' ' + safe : ''},`, '', 'Your message reached us. One of the two founders will reply by email within one working day to arrange the call.', '', 'If something is urgent, write to info@alternoon.com.', '', 'alternoon'];
    const c = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEAD_FROM || 'alternoon web <web@alternoon.com>',
        to: [email],
        reply_to: process.env.LEAD_TO || 'info@alternoon.com',
        subject: es ? 'Hemos recibido tu mensaje' : 'We got your message',
        text: text.join('\n'),
      }),
    });
    if (!c.ok) console.error('confirmation_failed', c.status, (await c.text()).slice(0, 300));
  } catch (e) {
    console.error('confirmation_failed', String(e).slice(0, 300));
  }
  return res.status(200).json({ ok: true });
};
