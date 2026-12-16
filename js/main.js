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

  const accountArticles = $$('#accounts .account');
  const acctFilterBtns = $$('[data-acct-filter]');

  const setAccountOpen = (article, open) => {
    if (!article) return;
    const btn = $('.acct-toggle', article);
    const body = $('.acct-body', article);
    if (!btn || !body) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const span = $('span', btn);
    if (span) span.textContent = open ? 'Hide T-Account' : 'Inspect T-Account';
    body.hidden = !open;
  };

  const applyAccountFilter = target => {
    acctFilterBtns.forEach(b => {
      const active = b.dataset.acctFilter === target;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    accountArticles.forEach(article => {
      const show = target === 'all' || article.id === target;
      article.hidden = !show;
      if (target !== 'all' && show) setAccountOpen(article, true);
    });
  };

  acctFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyAccountFilter(btn.dataset.acctFilter));
  });

  accountArticles.forEach(article => {
    const btn = $('.acct-toggle', article);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      setAccountOpen(article, !open);
    });
  });

  const revealAccount = id => {
    const target = document.getElementById(id);
    if (!target || !target.classList.contains('account')) return;
    if (target.hidden) applyAccountFilter('all');
    setAccountOpen(target, true);
  };

  const syncHashAccount = () => {
    const hashId = location.hash.slice(1);
    if (hashId.startsWith('acct-')) revealAccount(hashId);
  };
  syncHashAccount();
  addEventListener('hashchange', syncHashAccount);

  $$('a.folio').forEach(link => {
    const refId = link.dataset.ref || (link.getAttribute('href') || '').replace(/^#/, '');
    if (link.dataset.ref) {
      const toggleHighlight = active => () => {
        const target = document.getElementById(link.dataset.ref);
        if (target) target.classList.toggle('ref-hl', active);
      };
      link.addEventListener('mouseenter', toggleHighlight(true));
      link.addEventListener('mouseleave', toggleHighlight(false));
      link.addEventListener('focus', toggleHighlight(true));
      link.addEventListener('blur', toggleHighlight(false));
    }
    link.addEventListener('click', () => {
      if (refId.startsWith('acct-')) revealAccount(refId);
    });
  });

  const folioMap = {
    '1': 'opening',
    '2': 'journal',
    '3': 'acct-3',
    '4': 'acct-4',
    '5': 'acct-5',
    '6': 'balance',
    '7': 'open-account'
  };

  const skillFilterBtns = $$('[data-skill-filter]');
  const skillGroups = $$('.skill-group');
  const toggleAllSkillsBtn = $('#toggle-all-skills');

  const syncExpandAllBtn = () => {
    if (!toggleAllSkillsBtn) return;
    const visible = skillGroups.filter(g => !g.hidden);
    const allOpen = visible.length > 0 && visible.every(g => g.open);
    toggleAllSkillsBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    toggleAllSkillsBtn.textContent = allOpen ? 'Collapse all' : 'Expand all';
  };

  skillFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.skillFilter;
      skillFilterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      skillGroups.forEach(group => {
        const match = cat === 'all' || group.dataset.skillCat === cat;
        group.hidden = !match;
        if (cat !== 'all' && match) group.open = true;
      });
      syncExpandAllBtn();
    });
  });

  skillGroups.forEach(group => group.addEventListener('toggle', syncExpandAllBtn));

  if (toggleAllSkillsBtn) {
    toggleAllSkillsBtn.addEventListener('click', () => {
      const open = toggleAllSkillsBtn.getAttribute('aria-expanded') === 'true';
      const next = !open;
      skillGroups.forEach(group => {
        if (!group.hidden) group.open = next;
      });
      syncExpandAllBtn();
    });
  }
  syncExpandAllBtn();

  const drawer = $('#arch-drawer');
  const openDrawerBtn = $('#open-arch-drawer');
  const closeDrawerBtn = $('#close-arch-drawer');
  let lastFocus = null;

  const setDrawer = open => {
    if (!drawer) return;
    if (open) {
      lastFocus = document.activeElement;
      drawer.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeDrawerBtn) closeDrawerBtn.focus();
    } else {
      drawer.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }
  };

  if (openDrawerBtn && drawer) {
    openDrawerBtn.addEventListener('click', () => setDrawer(true));
  }
  if (closeDrawerBtn && drawer) {
    closeDrawerBtn.addEventListener('click', () => setDrawer(false));
  }
  if (drawer) {
    drawer.addEventListener('click', e => {
      if (e.target === drawer) setDrawer(false);
    });
  }

  addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) {
      setDrawer(false);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const active = document.activeElement;
    if (active && (/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName) || active.isContentEditable)) return;
    const id = folioMap[e.key];
    const target = id && document.getElementById(id);
    if (!target) return;
    if (id.startsWith('acct-')) revealAccount(id);
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
  });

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

  $$('.info-btn[aria-controls]').forEach(btn => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.hidden = open;
    });
  });
})();
