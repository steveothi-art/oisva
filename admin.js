/* admin.js — Espace d'administration OISVA-CENEB (Supabase Auth) */
const SUPABASE_URL = 'https://ccyvyxhgvdtkjvaccwsh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jEDVykkoxHey-ilYPw_lpgAQdd';

(function () {
  'use strict';
  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const $ = (id) => document.getElementById(id);

  let all = [];
  let onlyNew = false;

  async function refreshView() {
    const { data } = await db.auth.getSession();
    const logged = !!data.session;
    $('login').classList.toggle('hidden', logged);
    $('panel').classList.toggle('hidden', !logged);
    $('logout').classList.toggle('hidden', !logged);
    if (logged) load();
  }

  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('loginErr').textContent = '';
    const { error } = await db.auth.signInWithPassword({
      email: $('email').value.trim(),
      password: $('pwd').value
    });
    if (error) { $('loginErr').textContent = 'E-mail ou mot de passe incorrect.'; return; }
    $('pwd').value = '';
    refreshView();
  });

  $('logout').addEventListener('click', async () => { await db.auth.signOut(); all = []; refreshView(); });

  async function load() {
    const { data, error } = await db.from('messages').select('*').order('created_at', { ascending: false });
    if (error) { console.error(error); alert('Impossible de charger les messages.'); return; }
    all = data || [];
    render();
  }

  function cell(tr, text, cls) {
    const td = document.createElement('td');
    td.textContent = text || '';
    if (cls) td.className = cls;
    tr.appendChild(td);
    return td;
  }

  function btn(label, onClick) {
    const b = document.createElement('button');
    b.className = 'alt';
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  /* Numéro au format international pour WhatsApp (Côte d'Ivoire : indicatif 225) */
  function waNumber(tel) {
    let d = String(tel || '').replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    if (d.length > 0 && d.length <= 10 && !d.startsWith('225')) d = '225' + d;
    return d;
  }

  function replyMail(m) {
    const sujet = 'Re: ' + (m.sujet || 'Votre message à OISVA-CENEB');
    const citation = String(m.message || '').slice(0, 300);
    const corps = 'Bonjour ' + (m.nom || '') + ',\n\n\n\n---\nVotre message :\n' + citation;
    window.location.href = 'mailto:' + encodeURIComponent(m.email) +
      '?subject=' + encodeURIComponent(sujet) +
      '&body=' + encodeURIComponent(corps);
  }

  function replyWhatsApp(m) {
    const texte = 'Bonjour ' + (m.nom || '') + ', merci pour votre message à OISVA-CENEB. ';
    window.open('https://wa.me/' + waNumber(m.telephone) + '?text=' + encodeURIComponent(texte), '_blank', 'noopener');
  }

  function callPhone(m) {
    window.location.href = 'tel:' + String(m.telephone).replace(/[^\d+]/g, '');
  }

  function render() {
    const list = onlyNew ? all.filter((m) => !m.lu) : all;
    const body = $('rows');
    body.innerHTML = '';
    list.forEach((m) => {
      const tr = document.createElement('tr');
      if (!m.lu) tr.className = 'new';
      cell(tr, new Date(m.created_at).toLocaleString('fr-FR'));
      cell(tr, (m.nom || '') + (m.repondu ? ' ✓ Répondu' : ''));
      cell(tr, m.telephone);
      cell(tr, m.email);
      cell(tr, m.sujet);
      cell(tr, m.message, 'msg');

      const td = document.createElement('td');
      const box = document.createElement('div');
      box.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;';
      if (m.email) box.appendChild(btn('Répondre par e-mail', () => replyMail(m)));
      if (m.telephone) {
        box.appendChild(btn('WhatsApp', () => replyWhatsApp(m)));
        box.appendChild(btn('Appeler', () => callPhone(m)));
      }
      box.appendChild(btn(m.repondu ? 'Marquer non répondu' : 'Marquer répondu', () => toggle(m, 'repondu')));
      box.appendChild(btn(m.lu ? 'Marquer non lu' : 'Marquer lu', () => toggle(m, 'lu')));
      td.appendChild(box);
      tr.appendChild(td);
      body.appendChild(tr);
    });
    $('empty').classList.toggle('hidden', list.length > 0);
    const unread = all.filter((m) => !m.lu).length;
    const pending = all.filter((m) => !m.repondu).length;
    $('count').textContent = all.length + ' message(s) · ' + unread + ' non lu(s) · ' + pending + ' sans réponse';
  }

  async function toggle(m, field) {
    const { error } = await db.from('messages').update({ [field]: !m[field] }).eq('id', m.id);
    if (error) { console.error(error); alert('Mise à jour impossible.'); return; }
    m[field] = !m[field];
    render();
  }

  $('fAll').addEventListener('click', () => { onlyNew = false; $('fAll').classList.remove('alt'); $('fNew').classList.add('alt'); render(); });
  $('fNew').addEventListener('click', () => { onlyNew = true; $('fNew').classList.remove('alt'); $('fAll').classList.add('alt'); render(); });
  $('refresh').addEventListener('click', load);

  $('csv').addEventListener('click', () => {
    const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const head = ['Date', 'Nom', 'Téléphone', 'E-mail', 'Demande', 'Message', 'Lu', 'Répondu'];
    const lines = all.map((m) => [m.created_at, m.nom, m.telephone, m.email, m.sujet, m.message, m.lu ? 'oui' : 'non', m.repondu ? 'oui' : 'non'].map(q).join(','));
    const blob = new Blob(['\ufeff' + [head.map(q).join(',')].concat(lines).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'messages-oisva.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  refreshView();
})();