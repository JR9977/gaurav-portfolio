(() => {
  'use strict';

  const CONFIG = {
    theme: 'dossier',
    email: 'gaurav.ghoghari@hotmail.com',
    linkedin: 'https://www.linkedin.com/in/gaurav-ghoghari',
    cv: 'https://drive.google.com/file/d/1mmVHmPw_fAtRwGSetImnsphO8V_LpX9Q/view?usp=sharing',
    web3formsKey: 'be489783-0143-432e-b403-a4670d12049a'
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const MODE_COPY = {
    portfolio: {
      themeColor: '#111316',
      acctShow: 'Inspect architecture',
      acctHide: 'Hide details',
      nav1: 'Overview',
      nav2: 'Experience',
      nav3: 'Projects',
      nav4: 'Skills',
      nav5: 'Contact',
      spine: 'Gaurav Ghoghari · Backend Engineer · Surat',
      topLeft: 'Portfolio',
      topRight: 'Overview',
      heroH1: 'Gaurav Ghoghari',
      heroRole: 'PHP & Laravel Backend Engineer',
      openCol1: 'Focus',
      openCol2: 'Overview',
      openCol3: 'Section',
      ditto1: 'Core stack',
      ditto2: 'Production',
      ditto3: 'Education',
      openRow1Focus: 'Experience',
      openRow3Title: 'Verified production systems',
      jumpHint: ' Click section links or press 1 to 7 to jump.',
      heroCta: 'Get in touch',
      heroNote: 'Available for full-time backend engineering roles, freelance delivery, and technical architecture consulting.',
      journalTitle: 'Experience',
      journalFolio: 'Career',
      journalLede: 'Chronological backend engineering history across SaaS, e-commerce, and enterprise web platforms.',
      jCol1: 'Period',
      jCol2: 'Role & Organization',
      jCol3: 'Projects',
      jCol4: 'Years',
      totalLabel: 'Total experience',
      accountsTitle: 'Selected Work',
      accountsFolio: 'Projects',
      accountsLede: 'Core architecture, technical trade-offs, and shipped outcomes across production systems.',
      aboutBtn: 'Structure guide',
      fAll: 'All',
      f3: 'SaaS & AI',
      f4: 'Systems & Tooling',
      f5: 'Client Work',
      fPre3: '',
      fPre4: '',
      fPre5: '',
      tLeft: 'Challenge & Scope',
      tRight: 'Architecture & Delivery',
      stackLab: 'Stack',
      balanceTitle: 'Technical Stack',
      balanceFolio: 'Capabilities',
      balanceLede: 'Production technologies organized by layer and mapped directly to shipped systems.',
      sgRefCol: 'Work',
      contactTitle: 'Contact',
      contactFolio: 'Direct',
      contactLede: 'Send a brief note with your role or project scope. Opens pre-filled in your email app or copies directly.',
      msgLab: 'Project Details',
      submitBtn: 'Send message',
      footNote: 'Hand-built with semantic HTML, CSS, and vanilla JavaScript. No frameworks, privacy-conscious analytics.',
      taccountGuide: '<p><strong>Case study structure:</strong> Each entry separates inherited constraints from delivered architecture and production trade-offs.</p><ul><li><strong>Challenge &amp; Scope:</strong> Technical constraints, third-party integrations, and legacy bottlenecks.</li><li><strong>Architecture &amp; Delivery:</strong> Modular Laravel/PHP structure, async workers, APIs, and reliability guarantees.</li><li><strong>Stack:</strong> Production languages, frameworks, queues, and hosting environments.</li></ul>'
    },
    dossier: {
      themeColor: '#181c21',
      acctShow: 'View architecture',
      acctHide: 'Hide details',
      nav1: '01 Overview',
      nav2: '02 Career',
      nav3: '03 Projects',
      nav4: '04 Stack',
      nav5: '05 Contact',
      spine: 'GAURAV GHOGHARI · BACKEND ENGINEER · SURAT',
      topLeft: 'Portfolio',
      topRight: 'Overview',
      heroH1: 'Gaurav Ghoghari',
      heroRole: 'PHP & Laravel Backend Engineer',
      openCol1: 'Focus',
      openCol2: 'Summary',
      openCol3: 'Link',
      ditto1: 'Stack',
      ditto2: 'Work',
      ditto3: 'Degree',
      openRow1Focus: 'Career',
      openRow3Title: 'Verified production systems',
      jumpHint: ' Click links or press 1–7 to jump.',
      heroCta: 'Get in touch',
      heroNote: 'Available for backend engineering roles, contract delivery, and system architecture consulting.',
      journalTitle: 'Experience',
      journalFolio: 'Career',
      journalLede: 'Chronological backend engineering record across multi-tenant SaaS, commerce/IPN, and enterprise platforms.',
      jCol1: 'Period',
      jCol2: 'Role & Organization',
      jCol3: 'Link',
      jCol4: 'Years',
      totalLabel: 'Total experience',
      accountsTitle: 'Projects & Architecture',
      accountsFolio: 'Projects',
      accountsLede: 'Production systems broken down into inherited constraints, delivered architecture, and trade-offs.',
      aboutBtn: 'Case study guide',
      fAll: 'All (3)',
      f3: '03 · SaaS & AI',
      f4: '04 · Systems & OSS',
      f5: '05 · Client',
      fPre3: '',
      fPre4: '',
      fPre5: '',
      tLeft: 'Constraints & Scope',
      tRight: 'Architecture & Delivery',
      stackLab: 'Production stack',
      balanceTitle: 'Technical Stack',
      balanceFolio: 'Capabilities',
      balanceLede: 'Production languages, datastores, queues, and integrations mapped directly to shipped projects.',
      sgRefCol: 'Project',
      contactTitle: 'Contact',
      contactFolio: 'Direct',
      contactLede: 'Send a brief note with your role, project scope, or timeline. Opens in your mail client or copies cleanly.',
      msgLab: 'Project Details',
      submitBtn: 'Send message',
      footNote: 'Hand-built with semantic HTML, CSS, and vanilla JavaScript. No frameworks, privacy-conscious analytics. Press 1–7 to jump sections.',
      taccountGuide: '<p><strong>Case study breakdown:</strong> Each project separates inherited constraints from delivered architecture and reliability trade-offs.</p><ul><li><strong>Constraints &amp; Scope:</strong> Technical bottlenecks, external APIs, and legacy constraints.</li><li><strong>Architecture &amp; Delivery:</strong> Modular Laravel/PHP design, Redis/Horizon queues, idempotency, and SQL guarantees.</li><li><strong>Production stack:</strong> Verified languages, databases, and deployment infrastructure.</li></ul>'
    },
    ledger: {
      themeColor: '#7b1a1f',
      acctShow: 'Inspect T-Account',
      acctHide: 'Hide T-Account'
    }
  };

  const params = new URLSearchParams(location.search);
  const requestedTheme = params.get('theme');
  const activeTheme =
    requestedTheme === 'ledger' || requestedTheme === 'portfolio' || requestedTheme === 'dossier'
      ? requestedTheme
      : CONFIG.theme;
  document.documentElement.dataset.theme = activeTheme;

  const themePack = MODE_COPY[activeTheme] || MODE_COPY.ledger;
  const themeMeta = $('meta[name="theme-color"]');
  if (themeMeta && themePack.themeColor) themeMeta.content = themePack.themeColor;
  if (activeTheme === 'portfolio' || activeTheme === 'dossier') {
    $$('[data-copy]').forEach(el => {
      const val = themePack[el.dataset.copy];
      if (val !== undefined) el.textContent = val;
    });
    $$('[data-html-copy]').forEach(el => {
      const val = themePack[el.dataset.htmlCopy];
      if (val !== undefined) el.innerHTML = val;
    });
    $$('#accounts .acct-toggle span').forEach(s => { s.textContent = themePack.acctShow; });
  }

  const isStatic = /[?&]static\b/.test(location.search);
  if (isStatic) document.documentElement.classList.add('is-static');
  const reducedMotion =
    matchMedia('(prefers-reduced-motion: reduce)').matches || isStatic;

  const todayEl = $('#today');
  if (todayEl) {
    if ((activeTheme === 'portfolio' || activeTheme === 'dossier') && themePack.openRow1Focus) {
      const labelEl = document.createElement('span');
      labelEl.id = 'today';
      labelEl.textContent = themePack.openRow1Focus;
      todayEl.replaceWith(labelEl);
    } else {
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

  const mobileMq = matchMedia('(max-width: 640px)');
  const isMobileDeck = () => activeTheme === 'dossier' && mobileMq.matches;
  let mobileDeckActive = false;

  const tabs = $$('.index a');
  const sections = tabs.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const setCurrentTab = id => tabs.forEach(a => {
    const active = a.getAttribute('href') === `#${id}`;
    if (active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });

  const readProgressEl = $('#read-progress');
  const syncReadProgress = () => {
    if (!readProgressEl || isMobileDeck()) return;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    readProgressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const syncActiveTab = () => {
    if (isMobileDeck() || !sections.length) return;
    syncReadProgress();
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
      setCurrentTab(sections[sections.length - 1].id);
      return;
    }
    const triggerY = window.innerHeight * 0.42;
    let current = sections[0].id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= triggerY) current = section.id;
    }
    setCurrentTab(current);
  };

  let spyRaf = 0;
  const scheduleTabSync = () => {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(() => {
      spyRaf = 0;
      syncActiveTab();
    });
  };
  addEventListener('scroll', scheduleTabSync, { passive: true });
  addEventListener('resize', scheduleTabSync, { passive: true });
  addEventListener('hashchange', () => {
    if (isMobileDeck()) {
      setMobilePane(location.hash.slice(1) || 'opening');
      return;
    }
    syncActiveTab();
  });
  tabs.forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    if (!id) return;
    if (isMobileDeck()) {
      e.preventDefault();
      setMobilePane(id);
      history.replaceState(null, '', `#${id}`);
      return;
    }
    setCurrentTab(id);
  }));
  syncActiveTab();

  const accountsSection = $('#accounts');
  const accountArticles = $$('#accounts .account');
  const acctFilterBtns = $$('[data-acct-filter]');

  const isInstant = () => reducedMotion || document.documentElement.classList.contains('is-static');

  const setAccountOpen = (article, open) => {
    if (!article) return;
    const btn = $('.acct-toggle', article);
    const body = $('.acct-body', article);
    if (!btn || !body) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const span = $('span', btn);
    if (span) span.textContent = open ? themePack.acctHide : themePack.acctShow;
    body.classList.toggle('is-open', open);
    body.setAttribute('aria-hidden', open ? 'false' : 'true');
    body.inert = !open;
  };

  const applyAccountFilter = target => {
    if (accountsSection) accountsSection.dataset.mAcct = target;
    acctFilterBtns.forEach(b => {
      const active = b.dataset.acctFilter === target;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    accountArticles.forEach(article => {
      const show = target === 'all' || article.id === target;
      article.hidden = !show;
      if (target !== 'all' && target !== 'pipeline' && show) setAccountOpen(article, true);
    });
  };

  const pinTrigger = (el, fn) => {
    if (isMobileDeck()) {
      fn();
      return;
    }
    const before = el ? el.getBoundingClientRect().top : 0;
    fn();
    if (!el) return;
    const delta = el.getBoundingClientRect().top - before;
    if (Math.abs(delta) > 0.5) window.scrollBy({ top: delta, behavior: 'instant' });
  };

  acctFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => pinTrigger(btn, () => applyAccountFilter(btn.dataset.acctFilter)));
  });

  accountArticles.forEach(article => {
    const btn = $('.acct-toggle', article);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      pinTrigger(btn, () => setAccountOpen(article, !open));
    });
  });

  if (activeTheme === 'dossier' && window.innerWidth > 820) {
    setAccountOpen($('#acct-3'), true);
  }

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
    link.addEventListener('click', e => {
      if (refId.startsWith('acct-')) revealAccount(refId);
      if (!isMobileDeck()) return;
      e.preventDefault();
      if (refId === 'accounts') applyAccountFilter('acct-3');
      const targetId = link.closest('tr')?.querySelector('td.c-date')?.dataset.copy === 'ditto3' ? 'education' : refId;
      setMobilePane(targetId);
      history.replaceState(null, '', `#${targetId === 'education' ? 'education' : refId}`);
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

  const isDetailsOpen = d => d._targetOpen ?? d.classList.contains('is-open');

  const syncExpandAllBtn = () => {
    if (!toggleAllSkillsBtn) return;
    const visible = skillGroups.filter(g => !g.hidden);
    toggleAllSkillsBtn.hidden = visible.length <= 1;
    const allOpen = visible.length > 0 && visible.every(isDetailsOpen);
    toggleAllSkillsBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    toggleAllSkillsBtn.textContent = allOpen ? 'Collapse all' : 'Expand all';
  };

  const setDetailsOpen = (details, open, onDone) => {
    clearTimeout(details._closeTimer);
    details._targetOpen = open;
    const panel = $('.detail-panel', details);
    if (open) {
      details.open = true;
      if (panel) panel.inert = false;
      if (isInstant()) {
        details.classList.add('is-open');
        if (onDone) onDone();
        return;
      }
      if (onDone) onDone();
      void details.offsetHeight;
      requestAnimationFrame(() => {
        if (details._targetOpen) details.classList.add('is-open');
      });
      return;
    }
    details.classList.remove('is-open');
    if (panel) panel.inert = true;
    if (onDone) onDone();
    if (isInstant()) {
      details.open = false;
      return;
    }
    const finish = () => {
      clearTimeout(details._closeTimer);
      if (!details._targetOpen) details.open = false;
    };
    if (panel) panel.addEventListener('transitionend', e => {
      if (e.propertyName === 'grid-template-rows') finish();
    }, { once: true });
    details._closeTimer = setTimeout(finish, 360);
  };

  $$('details.row-more, details.skill-group').forEach(details => {
    const panel = $('.detail-panel', details);
    if (panel) panel.inert = !details.classList.contains('is-open');
    const summary = $('summary', details);
    if (!summary) return;
    summary.addEventListener('click', e => {
      e.preventDefault();
      const next = !isDetailsOpen(details);
      pinTrigger(summary, () => setDetailsOpen(details, next, syncExpandAllBtn));
    });
  });

  const applySkillFilter = cat => {
    skillFilterBtns.forEach(b => {
      const active = b.dataset.skillFilter === cat;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    skillGroups.forEach(group => {
      const match = cat === 'all' || group.dataset.skillCat === cat;
      group.hidden = !match;
      if (cat !== 'all' && match) setDetailsOpen(group, true);
    });
    syncExpandAllBtn();
  };

  skillFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pinTrigger(btn, () => applySkillFilter(btn.dataset.skillFilter));
    });
  });

  if (toggleAllSkillsBtn) {
    toggleAllSkillsBtn.addEventListener('click', () => {
      pinTrigger(toggleAllSkillsBtn, () => {
        const open = toggleAllSkillsBtn.getAttribute('aria-expanded') === 'true';
        const next = !open;
        skillGroups.forEach(group => {
          if (!group.hidden) setDetailsOpen(group, next);
        });
        syncExpandAllBtn();
      });
    });
  }
  syncExpandAllBtn();

  const drawer = $('#arch-drawer');
  const drawerSheet = $('.drawer-sheet', drawer);
  const openDrawerBtn = $('#open-arch-drawer');
  const closeDrawerBtn = $('#close-arch-drawer');
  const pageShell = $('.shell');
  const pageFoot = $('.cloth-foot');
  let lastFocus = null;
  let pushedDrawerState = false;

  const setDrawer = (open, fromHistory = false) => {
    if (!drawer) return;
    clearTimeout(drawer._lockTimer);
    if (open) {
      lastFocus = document.activeElement;
      if (!fromHistory) {
        history.pushState({ archDrawer: true }, '', '#arch-drawer');
        pushedDrawerState = true;
      }
      const sbw = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
      document.body.style.paddingRight = sbw ? `${sbw}px` : '';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      if (pageShell) pageShell.inert = true;
      if (pageFoot) pageFoot.inert = true;
      const drawerBody = $('.drawer-body', drawer);
      if (drawerBody) drawerBody.scrollTop = 0;
      if (drawerSheet) drawerSheet.scrollTop = 0;
      drawer.inert = false;
      drawer.setAttribute('aria-hidden', 'false');
      if (isInstant()) {
        drawer.classList.add('is-open');
        void drawer.offsetHeight;
        if (drawerSheet) drawerSheet.focus({ preventScroll: true });
      } else {
        requestAnimationFrame(() => {
          drawer.classList.add('is-open');
          void drawer.offsetHeight;
          if (drawerSheet) drawerSheet.focus({ preventScroll: true });
        });
      }
      return;
    }
    if (pageShell) pageShell.inert = false;
    if (pageFoot) pageFoot.inert = false;
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
    if (document.activeElement && drawer.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;
    if (!fromHistory && pushedDrawerState) {
      pushedDrawerState = false;
      history.back();
    } else if (fromHistory) {
      pushedDrawerState = false;
    } else if (location.hash === '#arch-drawer') {
      history.replaceState(null, '', isMobileDeck() ? '#accounts' : location.pathname + location.search);
    }
    const unlock = () => {
      clearTimeout(drawer._lockTimer);
      if (drawer.classList.contains('is-open')) return;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
    if (isInstant()) {
      unlock();
      return;
    }
    drawer.addEventListener('transitionend', e => {
      if (e.target === drawer && e.propertyName === 'opacity') unlock();
    }, { once: true });
    drawer._lockTimer = setTimeout(unlock, 290);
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

  addEventListener('popstate', () => {
    if (!drawer) return;
    const isOpen = drawer.classList.contains('is-open');
    if (location.hash === '#arch-drawer' && !isOpen) {
      if (isMobileDeck()) setMobilePane('accounts');
      setDrawer(true, true);
    } else if (location.hash !== '#arch-drawer' && isOpen) {
      setDrawer(false, true);
    }
  });

  if (drawer && location.hash === '#arch-drawer') {
    setDrawer(true, true);
  }

  addEventListener('keydown', e => {
    if (drawer && drawer.classList.contains('is-open')) {
      if (e.key === 'Escape') {
        setDrawer(false);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', drawer)
          .filter(el => el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const active = document.activeElement;
    if (active && (/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName) || active.isContentEditable)) return;
    const id = folioMap[e.key];
    const target = id && document.getElementById(id);
    if (!target) return;
    if (isMobileDeck()) {
      setMobilePane(id);
      history.replaceState(null, '', `#${id}`);
      return;
    }
    if (id.startsWith('acct-')) revealAccount(id);
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    setCurrentTab(id.startsWith('acct-') ? 'accounts' : id);
    history.replaceState(null, '', `#${id}`);
  });

  const form = $('#entry');
  const statusEl = $('#status');
  const say = msg => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    if (msg && window.innerWidth <= 640) {
      requestAnimationFrame(() => statusEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
    }
  };

  let toastRegion = null;
  const TOAST_ICONS = {
    success: '<svg class="toast-ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="m6.5 10.2 2.4 2.4 4.8-5"/></svg>',
    error: '<svg class="toast-ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 6v5M10 13.8h.01"/></svg>',
    info: '<svg class="toast-ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="6" y="6" width="10" height="11" rx="1.5"/><path d="M4 13V4.5A1.5 1.5 0 0 1 5.5 3H13"/></svg>'
  };

  const showToast = ({ type = 'info', title, message, duration = 5000 }) => {
    if (!toastRegion) {
      toastRegion = document.createElement('div');
      toastRegion.className = 'toast-region';
      toastRegion.setAttribute('aria-live', 'polite');
      toastRegion.setAttribute('aria-atomic', 'true');
      document.body.appendChild(toastRegion);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
    toast.innerHTML = `${TOAST_ICONS[type] || TOAST_ICONS.info}<div class="toast-body"><div class="toast-title"></div><div class="toast-msg"></div></div><button class="toast-close" type="button" aria-label="Dismiss notification">&times;</button>`;
    toast.querySelector('.toast-title').textContent = title;
    toast.querySelector('.toast-msg').textContent = message;

    const dismiss = () => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 240);
    };

    toast.querySelector('.toast-close').addEventListener('click', dismiss);
    toastRegion.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    if (duration > 0) setTimeout(dismiss, duration);
  };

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

    const isValidReply = value => {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      const digits = value.replace(/\D/g, '');
      const phoneOk = /^[+\d\s().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
      return emailOk || phoneOk;
    };

    const validate = () => {
      let firstInvalid = null;
      Object.entries(fields).forEach(([key, el]) => {
        if (!el) return;
        const val = el.value.trim();
        let message = '';
        if (!val) {
          message = errors[key];
        } else if (key === 'reply' && !isValidReply(val)) {
          message = 'Enter a valid email address or phone number (7+ digits).';
        }
        const errEl = $(`#e-${key}`);
        if (errEl) errEl.textContent = message;
        el.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (message && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    Object.values(fields).forEach(el => {
      if (!el) return;
      el.addEventListener('input', () => {
        const val = el.value.trim();
        if (!val) return;
        if (el.name === 'reply' && !isValidReply(val)) return;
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

    const submitBtn = form.querySelector('button[type="submit"]');
    const submitLabel = submitBtn?.querySelector('[data-copy="submitBtn"]');

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!validate()) { say(''); return; }
      trackEvent('submit_contact_form');
      const { subject, body } = compose();
      const kind = new FormData(form).get('kind') || 'a hello';
      const origText = submitLabel ? submitLabel.textContent : '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
      }
      if (submitLabel) submitLabel.textContent = 'Sending…';
      say('Sending your message…');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: CONFIG.web3formsKey,
            subject,
            from_name: 'Gaurav Portfolio',
            name: fields.name.value.trim(),
            reply_to: fields.reply.value.trim(),
            kind,
            message: fields.msg.value.trim(),
            botcheck: Boolean(form.querySelector('[name="botcheck"]')?.checked)
          })
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          const err = new Error(data.message || 'Submission failed');
          err.status = res.status;
          throw err;
        }

        form.reset();
        Object.values(fields).forEach(el => el && el.setAttribute('aria-invalid', 'false'));
        say('Message sent. Thank you!');
        showToast({
          type: 'success',
          title: 'Message sent',
          message: 'Thanks for reaching out — I will get back to you shortly.'
        });
        if (window.clarity) window.clarity('event', 'submit_contact_form_success');
      } catch (err) {
        const isQuota = err?.status === 429;
        say('Opening your email app. If nothing opens, use Copy as text.');
        showToast({
          type: isQuota ? 'info' : 'error',
          title: isQuota ? 'Opening your email app' : 'Direct send failed',
          message: 'Your inquiry is pre-filled in your email app, or use Copy as text.'
        });
        if (window.clarity) window.clarity('event', 'submit_contact_form_error');
        location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      } finally {
        clearTimeout(timeoutId);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.setAttribute('aria-busy', 'false');
        }
        if (submitLabel && origText) submitLabel.textContent = origText;
      }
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
          showToast({
            type: 'info',
            title: 'Copied to clipboard',
            message: 'Formatted inquiry text is ready to paste.'
          });
        } catch {
          say('Could not copy. Select the text and copy it by hand.');
        }
      });
    }
  }

  const heroEmail = $('#hero-email');
  if (heroEmail) {
    heroEmail.href = `mailto:${CONFIG.email}`;
    heroEmail.textContent = CONFIG.email;
  }

  const heroCopyBtn = $('#hero-copy');
  const heroStatus = $('#hero-status');
  if (heroCopyBtn) {
    heroCopyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.email);
        if (heroStatus) heroStatus.textContent = 'Email copied ✓';
        showToast({
          type: 'info',
          title: 'Email copied',
          message: CONFIG.email
        });
      } catch {
        if (heroStatus) heroStatus.textContent = CONFIG.email;
        showToast({
          type: 'error',
          title: 'Could not copy email',
          message: `Copy manually: ${CONFIG.email}`
        });
      }
      clearTimeout(heroCopyBtn._timer);
      heroCopyBtn._timer = setTimeout(() => {
        if (heroStatus) heroStatus.textContent = '';
      }, 2600);
    });
  }

  const heroLi = $('#hero-li');
  if (heroLi && CONFIG.linkedin) heroLi.href = CONFIG.linkedin;

  const printResumeBtn = $('#print-resume');
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }

  const mPrintBtn = $('#m-print-btn');
  if (mPrintBtn) {
    mPrintBtn.addEventListener('click', () => window.print());
  }

  const openAccountSection = $('#open-account');
  const journalRows = $$('.journal-table tbody tr:not(.total)');
  const mRoleTabs = $$('.m-role-tab');
  const mContactBtns = $$('[data-m-contact-btn]');
  const mobileNavLabels = {
    nav1: 'Overview',
    nav2: 'Career',
    nav3: 'Systems',
    nav4: 'Stack',
    nav5: 'Contact'
  };
  const mobileAcctLabels = {
    'acct-3': 'SaaS & AI',
    'acct-4': 'Systems',
    'acct-5': 'Client'
  };
  const mobileSkillLabels = {
    all: 'All',
    core: 'Backend',
    integrations: 'AI & Pay',
    infra: 'Infra'
  };
  const desktopSkillLabels = {
    all: 'All',
    core: 'Backend & DB',
    integrations: 'Payments & AI',
    infra: 'Frontend & Infra'
  };
  const mobileSideLabels = {
    dr: 'Constraints',
    cr: 'Architecture'
  };
  const desktopSideLabels = {
    dr: 'Constraints & Scope',
    cr: 'Architecture & Delivery'
  };

  const syncMobileNavLabels = mobile => {
    $$('.index .nav-label[data-copy]').forEach(el => {
      const key = el.dataset.copy;
      const val = mobile ? mobileNavLabels[key] : themePack[key];
      if (val !== undefined) el.textContent = val;
    });
    acctFilterBtns.forEach(btn => {
      const target = btn.dataset.acctFilter;
      if (target === 'pipeline' || target === 'all') return;
      const key = btn.dataset.copy;
      const val = mobile ? mobileAcctLabels[target] : themePack[key];
      if (val !== undefined) btn.textContent = val;
    });
    skillFilterBtns.forEach(btn => {
      const cat = btn.dataset.skillFilter;
      const val = mobile ? mobileSkillLabels[cat] : desktopSkillLabels[cat];
      if (val !== undefined) btn.textContent = val;
    });
    $$('[data-m-side-btn]').forEach(btn => {
      const side = btn.dataset.mSideBtn;
      const val = mobile ? mobileSideLabels[side] : desktopSideLabels[side];
      if (val !== undefined) btn.textContent = val;
    });
  };

  const mDirectCopyBtn = $('#m-direct-copy');
  if (mDirectCopyBtn) {
    mDirectCopyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.email);
        mDirectCopyBtn.textContent = 'Copied';
        showToast({
          type: 'info',
          title: 'Email copied',
          message: CONFIG.email
        });
      } catch {
        mDirectCopyBtn.textContent = 'Failed';
      }
      clearTimeout(mDirectCopyBtn._timer);
      mDirectCopyBtn._timer = setTimeout(() => {
        mDirectCopyBtn.textContent = 'Copy';
      }, 2200);
    });
  }

  const setAccountSide = (article, side) => {
    if (!article) return;
    article.dataset.mSide = side;
    $$('[data-m-side-btn]', article).forEach(btn => {
      const active = btn.dataset.mSideBtn === side;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  };

  accountArticles.forEach(article => {
    setAccountSide(article, 'dr');
    $$('[data-m-side-btn]', article).forEach(btn => {
      btn.addEventListener('click', () => setAccountSide(article, btn.dataset.mSideBtn));
    });
  });

  const setMobileRole = idx => {
    journalRows.forEach((row, i) => {
      const active = i === idx;
      row.classList.toggle('m-role-active', active);
      const details = $('details.row-more', row);
      if (details) {
        const panel = $('.detail-panel', details);
        details.open = active;
        details.classList.toggle('is-open', active);
        if (panel) panel.inert = !active;
      }
    });
    mRoleTabs.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  };

  mRoleTabs.forEach(btn => {
    btn.addEventListener('click', () => setMobileRole(Number(btn.dataset.roleIdx) || 0));
  });

  const setMobileContactTab = mode => {
    if (!openAccountSection) return;
    openAccountSection.dataset.mContact = mode;
    mContactBtns.forEach(btn => {
      const active = btn.dataset.mContactBtn === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  };

  mContactBtns.forEach(btn => {
    btn.addEventListener('click', () => setMobileContactTab(btn.dataset.mContactBtn));
  });

  function setMobilePane(targetId) {
    let paneId = targetId || 'opening';
    if (paneId === 'arch-drawer') {
      paneId = 'accounts';
    } else if (paneId.startsWith('acct-')) {
      applyAccountFilter(paneId);
      paneId = 'accounts';
    } else if (paneId === 'education') {
      paneId = 'open-account';
      setMobileContactTab('direct');
    } else if (!sections.some(s => s.id === paneId)) {
      paneId = 'opening';
    }
    sections.forEach(sec => {
      const active = sec.id === paneId;
      sec.classList.toggle('is-m-active', active);
      if (active) {
        sec.scrollTop = 0;
        $$('[data-post]', sec).forEach(el => el.classList.add('is-in'));
      }
    });
    setCurrentTab(paneId);
  }

  $$('#opening .entries.opening tbody tr').forEach(row => {
    row.addEventListener('click', e => {
      if (!isMobileDeck() || e.target.closest('a.folio')) return;
      const link = $('a.folio', row);
      if (link) link.click();
    });
  });

  $$('#opening .action-row a.btn[href^="#"], .cloth-foot a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      if (!isMobileDeck()) return;
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;
      e.preventDefault();
      if (targetId === 'open-account') setMobileContactTab('form');
      setMobilePane(targetId);
      history.replaceState(null, '', `#${targetId}`);
    });
  });

  const syncMobileDeckMode = () => {
    if (isMobileDeck()) {
      document.documentElement.dataset.mobileDeck = 'true';
      syncMobileNavLabels(true);
      if (mobileDeckActive) return;
      mobileDeckActive = true;
      setMobileRole(0);
      accountArticles.forEach(a => setAccountSide(a, 'dr'));
      const currentAcctFilter = accountsSection?.dataset.mAcct;
      if (!currentAcctFilter || currentAcctFilter === 'all') {
        applyAccountFilter('acct-3');
      }
      const activeSkillBtn = skillFilterBtns.find(b => b.classList.contains('is-active'));
      if (!activeSkillBtn || activeSkillBtn.dataset.skillFilter === 'all') {
        applySkillFilter('core');
      }
      setMobileContactTab('form');
      const hashTarget = location.hash.slice(1) || 'opening';
      setMobilePane(hashTarget === 'arch-drawer' ? 'accounts' : hashTarget);
      return;
    }
    delete document.documentElement.dataset.mobileDeck;
    syncMobileNavLabels(false);
    if (!mobileDeckActive) return;
    mobileDeckActive = false;
    sections.forEach(sec => sec.classList.remove('is-m-active'));
    journalRows.forEach(row => row.classList.remove('m-role-active'));
    if (accountsSection?.dataset.mAcct === 'pipeline') {
      applyAccountFilter('all');
    }
    if (window.innerWidth > 820) setAccountOpen($('#acct-3'), true);
    syncActiveTab();
  };

  if (typeof mobileMq.addEventListener === 'function') {
    mobileMq.addEventListener('change', syncMobileDeckMode);
  } else if (typeof mobileMq.addListener === 'function') {
    mobileMq.addListener(syncMobileDeckMode);
  }
  syncMobileDeckMode();

  const balanceSection = $('#balance');
  let printSnapshot = null;
  addEventListener('beforeprint', () => {
    if (printSnapshot) return;
    if (drawer && balanceSection) balanceSection.before(drawer);
    printSnapshot = {
      details: $$('details.row-more, details.skill-group').map(d => {
        const wasOpen = d.open;
        const panel = $('.detail-panel', d);
        d.open = true;
        d.classList.add('is-open');
        if (panel) panel.inert = false;
        return [d, wasOpen];
      }),
      panels: $$('.acct-body, .info-panel').map(p => {
        const wasInert = p.inert;
        p.inert = false;
        return [p, wasInert];
      }),
      hidden: $$('#accounts .account[hidden], .skill-group[hidden]').map(el => {
        el.hidden = false;
        return el;
      })
    };
  });
  addEventListener('afterprint', () => {
    if (!printSnapshot) return;
    if (drawer && pageFoot) pageFoot.before(drawer);
    printSnapshot.details.forEach(([d, wasOpen]) => {
      d.open = wasOpen;
      d.classList.toggle('is-open', wasOpen);
      const panel = $('.detail-panel', d);
      if (panel) panel.inert = !wasOpen;
    });
    printSnapshot.panels.forEach(([p, wasInert]) => {
      p.inert = wasInert;
    });
    printSnapshot.hidden.forEach(el => {
      el.hidden = true;
    });
    printSnapshot = null;
  });

  const stageSpecs = {
    '1': {
      label: 'Stage 1 · Ingress',
      text: 'Multi-panel Laravel routes, signed webhook endpoints (Stripe, Razorpay, PayPal, Cashfree, JVZoo IPN), and Delhivery shipping callbacks enter with request validation and replay guards.'
    },
    '2': {
      label: 'Stage 2 · Security & Guard',
      text: 'Laravel Sanctum/Passport bearer auth, RBAC role gates, webhook HMAC signature checks, and wallet balance validation block unauthorized or duplicate requests before queuing work.'
    },
    '3': {
      label: 'Stage 3 · Async Queue Workers',
      text: 'Slow OpenAI, Claude, Gemini, ElevenLabs, HeyGen, Sarvam, Deepgram, and PHP/FFmpeg jobs run off-thread on Redis & Laravel Horizon with retries, backoff, and timeout isolation.'
    },
    '4': {
      label: 'Stage 4 · Atomic SQL & Live UI',
      text: 'Credit debits, payout ledgers, and refund rollbacks commit atomically inside MySQL/PostgreSQL transactions, then Laravel Reverb pushes live status events straight to the browser.'
    }
  };
  const stageDetailEl = $('#arch-stage-detail');
  const inlineStageDetailEl = $('#inline-arch-detail');
  const stageNodes = $$('[data-stage]');
  const setArchStage = n => {
    const spec = stageSpecs[n];
    if (!spec) return;
    stageNodes.forEach(el => {
      const active = el.dataset.stage === n;
      el.classList.toggle('is-selected', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (stageDetailEl) {
      $('.small', stageDetailEl).textContent = spec.label;
      $('p', stageDetailEl).textContent = spec.text;
    }
    if (inlineStageDetailEl) {
      $('.bp-readout-tag', inlineStageDetailEl).textContent = spec.label;
      $('p', inlineStageDetailEl).textContent = spec.text;
    }
  };
  stageNodes.forEach(el => {
    el.addEventListener('click', () => setArchStage(el.dataset.stage));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setArchStage(el.dataset.stage);
      }
    });
  });

  const contactEmail = $('#c-email');
  if (contactEmail) {
    contactEmail.href = `mailto:${CONFIG.email}`;
    contactEmail.textContent = CONFIG.email;
  }

  const linkedinEl = $('#c-linkedin');
  if (linkedinEl && CONFIG.linkedin) {
    linkedinEl.href = CONFIG.linkedin;
    linkedinEl.textContent = CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, '');
  }

  if (CONFIG.cv) {
    $$('#hero-cv, #c-cv').forEach(el => {
      el.href = CONFIG.cv;
    });
  }

  $$('.info-btn[aria-controls]').forEach(btn => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', () => {
      pinTrigger(btn, () => {
        const next = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', next ? 'true' : 'false');
        panel.classList.toggle('is-open', next);
        panel.setAttribute('aria-hidden', next ? 'false' : 'true');
        panel.inert = !next;
      });
    });
  });

  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };

  const trackEvent = name => window.clarity('event', name);

  const utmParams = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign', 'ref'].forEach(key => {
    const val = utmParams.get(key);
    if (val) window.clarity('set', key, val.slice(0, 64));
  });

  const explicitSource = (utmParams.get('ref') || utmParams.get('utm_source') || '').toLowerCase();
  const refHost = (() => {
    try { return document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; }
    catch { return ''; }
  })();
  const sourceChannel = explicitSource
    || (refHost.includes('linkedin') ? 'linkedin'
      : refHost.includes('github') ? 'github'
        : refHost.includes('google') ? 'google'
          : refHost || 'direct');
  window.clarity('set', 'source_channel', sourceChannel.slice(0, 64));

  let lastTrackedView = location.pathname + location.hash;
  const trackVirtualView = () => {
    const current = location.pathname + location.hash;
    if (current === lastTrackedView) return;
    lastTrackedView = current;
    window.va('pageview', { url: location.href });
    window.clarity('set', 'section', location.hash || '#opening');
  };

  const origReplaceState = history.replaceState.bind(history);
  history.replaceState = (...args) => {
    origReplaceState(...args);
    trackVirtualView();
  };
  addEventListener('hashchange', trackVirtualView);

  if ('IntersectionObserver' in window) {
    const seenSections = new Set();
    const secObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const id = entry.target.id;
        if (entry.isIntersecting && id && !seenSections.has(id)) {
          seenSections.add(id);
          window.clarity('set', 'max_section', id);
          trackEvent(`section_view_${id}`);
        }
      });
    }, { threshold: 0.35 });

    $$('section[id]').forEach(sec => secObserver.observe(sec));
  }

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (link) {
      const href = link.getAttribute('href') || '';
      if (link.id === 'hero-cv' || link.id === 'c-cv' || href.includes('drive.google.com') || href.endsWith('.pdf')) {
        trackEvent('click_cv_resume');
      } else if (link.id === 'c-linkedin' || href.includes('linkedin.com')) {
        trackEvent('click_linkedin');
      } else if (link.id === 'hero-email' || link.id === 'c-email' || href.startsWith('mailto:')) {
        trackEvent('click_email');
      }
    }

    if (e.target.closest('#hero-copy')) trackEvent('copy_hero_email');
    if (e.target.closest('#copy')) trackEvent('copy_contact_message');
    if (e.target.closest('#open-arch-drawer')) trackEvent('open_architecture_drawer');
    if (e.target.closest('#m-print-btn')) trackEvent('click_save_pdf');

    const filterBtn = e.target.closest('[data-acct-filter]');
    if (filterBtn) trackEvent(`filter_project_${filterBtn.dataset.acctFilter}`);

    const acctToggle = e.target.closest('.acct-toggle');
    if (acctToggle) {
      const articleId = acctToggle.closest('article')?.id || 'project';
      trackEvent(`toggle_${articleId}`);
    }

    const stageNode = e.target.closest('[data-stage]');
    if (stageNode) trackEvent(`arch_stage_${stageNode.dataset.stage}`);
  });

  addEventListener('beforeprint', () => trackEvent('print_save_pdf'));
  addEventListener('error', e => {
    if (e?.message) window.clarity('set', 'last_error', String(e.message).slice(0, 100));
    trackEvent('js_error');
  });
})();
