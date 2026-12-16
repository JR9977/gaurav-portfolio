/* Gaurav Ghoghari portfolio — vanilla JS, zero dependencies. */
(() => {
  'use strict';

  const CONFIG = {
    email: 'gaurav.ghoghari@hotmail.com',
    whatsapp: '',
    linkedin: 'https://www.linkedin.com/in/gaurav-ghoghari'
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion =
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    /[?&]static\b/.test(location.search);

  /* Populate opening entry with local calendar date. */
  const todayEl = $('#today');
  if (todayEl) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    todayEl.dateTime = `${yyyy}-${mm}-${dd}`;
    todayEl.textContent = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  /* Reveal ledger rows once fonts are ready, with a fallback timeout so content never stays hidden. */
  const posts = $$('[data-post]');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    posts.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    const observeAll = () => posts.forEach(el => io.observe(el));
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fontsReady.then(observeAll);
    setTimeout(() => posts.forEach(el => el.classList.add('is-in')), 4000);
  }

  /* Highlight active section tab in the thumb index. */
  const tabs = $$('.index a');
  const sections = tabs.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const setCurrentTab = id => tabs.forEach(a => {
    const active = a.getAttribute('href') === `#${id}`;
    if (active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setCurrentTab(visible.target.id);
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01] });
    sections.forEach(section => spy.observe(section));
  }
  setCurrentTab('opening');

  /* Highlight target account when hovering or focusing a folio reference. */
  $$('a.folio[data-ref]').forEach(link => {
    const toggleHighlight = active => () => {
      const target = document.getElementById(link.dataset.ref);
      if (target) target.classList.toggle('ref-hl', active);
    };
    link.addEventListener('mouseenter', toggleHighlight(true));
    link.addEventListener('mouseleave', toggleHighlight(false));
    link.addEventListener('focus', toggleHighlight(true));
    link.addEventListener('blur', toggleHighlight(false));
  });

  /* Numeric keys 1-7 jump directly to the corresponding folio. */
  const folioMap = {
    '1': 'opening',
    '2': 'journal',
    '3': 'acct-3',
    '4': 'acct-4',
    '5': 'acct-5',
    '6': 'balance',
    '7': 'open-account'
  };
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    const id = folioMap[e.key];
    const target = id && document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
  });

  /* Contact form: compose mailto, clipboard copy, or WhatsApp message. */
  const form = $('#entry');
  const statusEl = $('#status');
  const say = msg => { if (statusEl) statusEl.textContent = msg; };

  if (form) {
    const fields = {
      name: $('#f-name'),
      reply: $('#f-reply'),
      msg: $('#f-msg')
    };
    const errors = {
      name: 'Add your name so I know who to reply to.',
      reply: 'Add an email or phone number so I can reply.',
      msg: 'Write a line about the work, even a short one.'
    };

    const validate = () => {
      let firstInvalid = null;
      Object.entries(fields).forEach(([key, el]) => {
        if (!el) return;
        const missing = !el.value.trim();
        const errEl = $(`#e-${key}`);
        if (errEl) errEl.textContent = missing ? errors[key] : '';
        el.setAttribute('aria-invalid', missing ? 'true' : 'false');
        if (missing && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    Object.values(fields).forEach(el => {
      if (!el) return;
      el.addEventListener('input', () => {
        if (!el.value.trim()) return;
        const errEl = $(`#e-${el.name}`);
        if (errEl) errEl.textContent = '';
        el.setAttribute('aria-invalid', 'false');
      });
    });

    const compose = () => {
      const kind = new FormData(form).get('kind') || 'a hello';
      const body =
`Hello Gaurav,

I'm writing about ${kind}.

${fields.msg.value.trim()}

${fields.name.value.trim()}
Reply to: ${fields.reply.value.trim()}`;
      return { subject: `Portfolio: ${kind}`, body };
    };

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate()) { say(''); return; }
      const { subject, body } = compose();
      say('Opening your email app. If nothing opens, use Copy as text.');
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    const copyBtn = $('#copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (!validate()) { say(''); return; }
        const { subject, body } = compose();
        const text = `To: ${CONFIG.email}\nSubject: ${subject}\n\n${body}`;
        try {
          await navigator.clipboard.writeText(text);
          say('Copied. Paste it into any email.');
        } catch {
          say('Could not copy. Select the text and copy it by hand.');
        }
      });
    }

    const waBtn = $('#wa');
    if (waBtn && CONFIG.whatsapp) {
      waBtn.hidden = false;
      waBtn.addEventListener('click', () => {
        if (!validate()) return;
        const { body } = compose();
        window.open(
          `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(body)}`,
          '_blank',
          'noopener,noreferrer'
        );
      });
    }
  }

  /* Sync direct contact links from CONFIG. */
  const heroEmail = $('#hero-email');
  if (heroEmail) {
    heroEmail.href = `mailto:${CONFIG.email}`;
    heroEmail.textContent = CONFIG.email;
  }

  const contactEmail = $('#c-email');
  if (contactEmail) {
    contactEmail.href = `mailto:${CONFIG.email}`;
    contactEmail.textContent = CONFIG.email;
  }

  const heroWa = $('#hero-wa');
  if (heroWa && CONFIG.whatsapp) {
    heroWa.hidden = false;
    heroWa.href = `https://wa.me/${CONFIG.whatsapp}`;
    heroWa.target = '_blank';
    heroWa.rel = 'noopener noreferrer';
  }

  const linkedinEl = $('#c-linkedin');
  if (linkedinEl && CONFIG.linkedin) {
    linkedinEl.href = CONFIG.linkedin;
    linkedinEl.textContent = CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, '');
  }
})();
