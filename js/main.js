/* Gaurav portfolio. Plain JS, no dependencies. */
(() => {
  'use strict';

  /* ----- edit these: where the contact form sends things ----- */
  const CONFIG = {
    email: 'hello@example.com',   // TODO: your real email
    whatsapp: '',                 // e.g. '919XXXXXXXXX' (country code, no +). Leave empty to hide the button.
    github: '',                   // e.g. 'https://github.com/username'
    linkedin: ''                  // e.g. 'https://www.linkedin.com/in/username'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static\b/.test(location.search);

  /* ----- the opening entry is dated today ----- */
  const t = $('#today');
  if (t) {
    const d = new Date();
    t.dateTime = d.toISOString().slice(0, 10);
    t.textContent = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  /* ----- posting: rows are written as they arrive in view ----- */
  const posts = $$('[data-post]');
  if (reduced || !('IntersectionObserver' in window)) {
    posts.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    // wait for fonts so the first post doesn't reflow
    const start = () => posts.forEach(el => io.observe(el));
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
    setTimeout(() => posts.forEach(el => el.classList.add('is-in')), 4000); // never leave content hidden
  }

  /* ----- index tabs follow the page ----- */
  const tabs = $$('.index a');
  const sections = tabs.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const setCurrent = id => tabs.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(entries => {
      const vis = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (vis) setCurrent(vis.target.id);
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01] });
    sections.forEach(s => spy.observe(s));
  }
  setCurrent('opening');

  /* ----- folios are cross-references: hover one and the entry it points to lights up ----- */
  $$('a.folio[data-ref]').forEach(a => {
    const target = () => document.getElementById(a.dataset.ref);
    const on = () => { const el = target(); el && el.classList.add('ref-hl'); };
    const off = () => { const el = target(); el && el.classList.remove('ref-hl'); };
    a.addEventListener('mouseenter', on); a.addEventListener('mouseleave', off);
    a.addEventListener('focus', on); a.addEventListener('blur', off);
  });
  // keyboard address: press 1-7 to turn to that folio's section
  const folioMap = { '1': 'opening', '2': 'journal', '3': 'acct-3', '4': 'acct-4', '5': 'acct-5', '6': 'balance', '7': 'open-account' };
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    const id = folioMap[e.key];
    if (id) { const el = document.getElementById(id); if (el) { el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); history.replaceState(null, '', '#' + id); } }
  });

  /* ----- contact: the form writes the email ----- */
  const form = $('#entry');
  const status = $('#status');
  const say = msg => { status.textContent = msg; };
  const fields = { name: $('#f-name'), reply: $('#f-reply'), msg: $('#f-msg') };
  const errors = {
    name: 'Add your name so I know who to reply to.',
    reply: 'Add an email or phone number so I can reply.',
    msg: 'Write a line about the work, even a short one.'
  };

  const validate = () => {
    let first = null;
    Object.entries(fields).forEach(([k, el]) => {
      const bad = !el.value.trim();
      $('#e-' + k).textContent = bad ? errors[k] : '';
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  };
  Object.values(fields).forEach(el => el.addEventListener('input', () => {
    if (el.value.trim()) { $('#e-' + el.name).textContent = ''; el.setAttribute('aria-invalid', 'false'); }
  }));

  const compose = () => {
    const kind = (new FormData(form).get('kind')) || 'a hello';
    const body =
`Hello Gaurav,

I'm writing about ${kind}.

${fields.msg.value.trim()}

${fields.name.value.trim()}
Reply to: ${fields.reply.value.trim()}`;
    return { subject: `Portfolio: ${kind}`, body };
  };

  const emailIsPlaceholder = /@example\.com$/i.test(CONFIG.email);
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) { say(''); return; }
    if (emailIsPlaceholder) { say('The destination email is not set yet. Add yours in js/main.js. Copy as text still works.'); return; }
    const { subject, body } = compose();
    say('Opening your email app. If nothing opens, use Copy as text.');
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  $('#copy').addEventListener('click', async () => {
    if (!validate()) { say(''); return; }
    const { subject, body } = compose();
    const text = `To: ${CONFIG.email}\nSubject: ${subject}\n\n${body}`;
    try { await navigator.clipboard.writeText(text); say('Copied. Paste it into any email.'); }
    catch { say('Could not copy. Select the text and copy it by hand.'); }
  });

  const wa = $('#wa');
  if (CONFIG.whatsapp) {
    wa.hidden = false;
    wa.addEventListener('click', e => {
      e.preventDefault();
      if (!validate()) return;
      const { body } = compose();
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
    });
  }

  /* contact rows */
  const em = $('#c-email');
  if (em) { em.href = `mailto:${CONFIG.email}`; }
  const hem = $('#hero-email');
  if (hem) {
    hem.href = `mailto:${CONFIG.email}`;
    if (!emailIsPlaceholder) hem.textContent = CONFIG.email;      // drops the placeholder mark
  }
  if (em && !emailIsPlaceholder) em.textContent = CONFIG.email;
  const hwa = $('#hero-wa');
  if (hwa && CONFIG.whatsapp) { hwa.hidden = false; hwa.href = `https://wa.me/${CONFIG.whatsapp}`; hwa.target = '_blank'; hwa.rel = 'noopener'; }
  if (CONFIG.github) { const a = $('#c-github'); a.href = CONFIG.github; a.textContent = CONFIG.github.replace(/^https?:\/\//, ''); }
  if (CONFIG.linkedin) { const a = $('#c-linkedin'); a.href = CONFIG.linkedin; a.textContent = CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, ''); }

  /* tell the owner what is still placeholder */
  const left = $$('.ph').length + $$('.tag-sample').length;
  if (left) console.info(`[ledger] ${left} placeholder or sample items are still on the page. See PLACEHOLDERS.md.`);
})();
