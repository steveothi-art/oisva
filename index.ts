// Edge Function Supabase : e-mail à chaque nouveau message (via Resend)
// Secrets : RESEND_API_KEY, MAIL_TO, MAIL_FROM, WEBHOOK_SECRET

const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

const oneLine = (s: unknown) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim();
const isEmail = (s: unknown) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s ?? ''));

Deno.serve(async (req) => {
  // Vérifie que l'appel vient bien de notre webhook
const secret = Deno.env.get('WEBHOOK_SECRET');
  if (!secret || req.headers.get('x-webhook-secret') !== secret) {
    return new Response('Unauthorized', { status: 401 });
  }

const apiKey = Deno.env.get('RESEND_API_KEY');
const from = Deno.env.get('MAIL_FROM');
const to = Deno.env.get('MAIL_TO');
  if (!apiKey || !from || !to) {
    console.error('Secret manquant : RESEND_API_KEY, MAIL_FROM ou MAIL_TO');
    return new Response('Configuration manquante', { status: 500 });
  }

  let payload: any;
  try {
    payload = await req.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  const m = payload?.record;
  if (payload?.type !== 'INSERT' || !m) return new Response('ignored', { status: 200 });

  const html = `
    <h2>Nouveau message sur le site OISVA-CENEB</h2>
    <p><b>Nom :</b> ${esc(m.nom)}<br>
       <b>Téléphone :</b> ${esc(m.telephone)}<br>
       <b>E-mail :</b> ${esc(m.email)}<br>
       <b>Demande :</b> ${esc(m.sujet)}</p>
    <p style="white-space:pre-wrap">${esc(m.message)}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      ...(isEmail(m.email) ? { reply_to: m.email } : {}),
      subject: `Nouveau message : ${oneLine(m.sujet) || 'Contact'} — ${oneLine(m.nom) || 'Visiteur'}`,
      html,
    }),
  });

  const out = await res.text();
  if (!res.ok) console.error('Erreur Resend', res.status, out);
  return new Response(out, { status: res.ok ? 200 : 502 });
});