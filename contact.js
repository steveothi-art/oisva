/* =========================================================
   contact.js — Formulaire OISVA-CENEB (#help-form) → Supabase
   Ordre des scripts dans contact.html, avant </body> :
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   <script src="contact.js"></script>
   ========================================================= */

// URL du projet : SANS /rest/v1/ à la fin
const SUPABASE_URL = 'https://ccyvyxhgvdtkjvaccwsh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jEDVykkoxHey-ilYAdbVPw_lpgAQddB';

(function () {
  'use strict';

  if (!window.supabase) {
    console.error('supabase-js non chargé : vérifie la balise <script> avant contact.js');
    return;
  }

  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const form = document.getElementById('help-form');
  if (!form) return;

  const btn = form.querySelector('button[type="submit"]');
  const status = document.getElementById('form-status');

  const isEN = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const TEXTS = {
    fr: {
      sending: 'Envoi en cours…',
      success: 'Merci ! Votre demande a bien été envoyée.',
      error: 'Une erreur est survenue. Veuillez réessayer.',
      timeout: 'Le serveur met trop de temps à répondre. Veuillez réessayer.',
      wait: 'Veuillez patienter quelques secondes avant de renvoyer.'
    },
    en: {
      sending: 'Sending…',
      success: 'Thank you! Your request has been sent.',
      error: 'An error occurred. Please try again.',
      timeout: 'The server is taking too long to respond. Please try again.',
      wait: 'Please wait a few seconds before sending again.'
    }
  };
  const t = (k) => TEXTS[isEN() ? 'en' : 'fr'][k];

  function show(message, type) {
    if (!status) return;
    status.textContent = message;
    status.style.display = 'block';
    status.style.fontWeight = '600';
    status.style.color =
      type === 'success' ? '#1b5e20' : type === 'error' ? '#b71c1c' : '#0d47a1';
  }

  // Lit un champ par son attribut name
  const get = (name) => (form.elements[name] ? form.elements[name].value.trim() : '');

  let lastSent = 0;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Piège anti-robots
    if (get('website') !== '') return;

    // Validation native du navigateur (le formulaire a "novalidate")
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (Date.now() - lastSent < 15000) {
      show(t('wait'), 'error');
      return;
    }

    // Correspondance champs du formulaire → colonnes de la table "messages"
    const data = {
      nom: get('name'),
      telephone: get('phone') || null,
      email: get('email'),
      sujet: get('request_type') || null,
      message: get('message')
    };

    if (btn) btn.disabled = true;
    show(t('sending'), 'info');

    try {
      const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('timeout')), 15000)
      );
      const { error } = await Promise.race([db.from('messages').insert(data), timeout]);
      if (error) throw error;

      lastSent = Date.now();
      form.reset();
      show(t('success'), 'success');
    } catch (err) {
      console.error('Erreur envoi :', err);
      show(err && err.message === 'timeout' ? t('timeout') : t('error'), 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  });
})();