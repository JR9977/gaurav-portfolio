/*
 * Orbit — mobile-only navigation layer (<= 640px).
 *
 * Builds a full-screen "orbit" home (name in the centre, five floating nodes),
 * and opens the existing mobile panes from it with a radial reveal.
 * It never touches desktop / tablet: it only mounts while the viewport matches
 * (max-width: 640px) and removes itself completely when the viewport grows.
 * Pane switching is delegated to the existing deck (it clicks the hidden
 * `.index` links), so all existing behaviour and analytics keep working.
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const mq = matchMedia('(max-width: 640px)');
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const isStatic = /[?&]static\b/.test(location.search);
  const reduced = () => reducedQuery.matches || isStatic;

  const NODES = [
    { id: 'opening', n: '01', label: 'About', ux: 0, uy: -1, size: 70, fd: 7.2, fo: -1.2, fx: 3, fy: -6 },
    { id: 'journal', n: '02', label: 'Career', ux: 0.951, uy: -0.309, size: 66, fd: 8.6, fo: -3.4, fx: -4, fy: 5 },
    { id: 'accounts', n: '03', label: 'Projects', ux: 0.588, uy: 0.809, size: 72, fd: 6.8, fo: -5.1, fx: 3, fy: 6 },
    { id: 'balance', n: '04', label: 'Stack', ux: -0.588, uy: 0.809, size: 66, fd: 9.2, fo: -2.2, fx: -3, fy: -5 },
    { id: 'open-account', n: '05', label: 'Contact', ux: -0.951, uy: -0.309, size: 70, fd: 7.9, fo: -6.3, fx: 4, fy: 5 }
  ];

  // Which node a pane id belongs to (folio links can land on sub-panes).
  const paneToNode = id => {
    if (!id) return 'opening';
    if (id === 'education') return 'open-account';
    if (id.startsWith('acct-')) return 'accounts';
    return NODES.some(n => n.id === id) ? id : 'opening';
  };

  const ICONS = {
    opening:
      '<svg class="ico ico-about" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><circle class="rg" cx="12" cy="12" r="8.2"/></svg>',
    journal:
      '<svg class="ico ico-career" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4v16"/><path class="tk tk1" pathLength="1" d="M6.5 6.5h12"/><path class="tk tk2" pathLength="1" d="M6.5 12h8.5"/><path class="tk tk3" pathLength="1" d="M6.5 17.5h10.5"/></svg>',
    accounts:
      '<svg class="ico ico-projects" viewBox="0 0 24 24" aria-hidden="true"><path class="ln" pathLength="1" d="M3.5 12h17"/><circle class="nd" style="--k:0" cx="3.8" cy="12" r="1.6"/><circle class="nd" style="--k:1" cx="9.4" cy="12" r="1.6"/><circle class="nd" style="--k:2" cx="14.6" cy="12" r="1.6"/><circle class="nd" style="--k:3" cx="20.2" cy="12" r="1.6"/></svg>',
    balance:
      '<svg class="ico ico-stack" viewBox="0 0 24 24" aria-hidden="true"><path class="l1" d="M12 3.5 20.5 8 12 12.5 3.5 8Z"/><path class="l2" d="M3.5 12 12 16.5 20.5 12"/><path class="l3" d="M3.5 16 12 20.5 20.5 16"/></svg>',
    'open-account':
      '<svg class="ico ico-contact" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path class="ltr" d="M8 13h8"/><path class="flap" d="M4 7.2 12 13l8-5.8"/></svg>'
  };

  const ARROW_BACK =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10H4.5M9.5 4.5 4 10l5.5 5.5"/></svg>';

  let orbit = null;
  let shell = null;
  let leaf = null;
  let mounted = false;
  let state = 'home';
  let pushed = false;
  let ignorePops = 0;
  let lastNodeId = 'opening';
  let anim = null;
  let observer = null;
  let raf = 0;
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  const cleanup = [];

  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanup.push(() => target.removeEventListener(type, fn, opts));
  };

  const deckReady = () =>
    root.dataset.theme === 'dossier' && root.dataset.mobileDeck === 'true';

  const hrefOf = (sel, fallback) => {
    const el = document.querySelector(sel);
    return (el && el.getAttribute('href')) || fallback;
  };

  const setState = next => {
    state = next;
    root.dataset.orbit = next;
    if (orbit) orbit.inert = next === 'pane' || next === 'opening' || next === 'closing';
    if (leaf) leaf.inert = next === 'home';
    if (shell) shell.inert = next === 'home';
    if (next === 'home') orbit && orbit.removeAttribute('data-fire');
  };

  const build = () => {
    const el = document.createElement('div');
    el.className = 'orbit';
    el.setAttribute('role', 'navigation');
    el.setAttribute('aria-label', 'Portfolio sections');

    const cv = hrefOf('#hero-cv', '#');
    const mail = hrefOf('#hero-email', '#');
    const li = hrefOf('#hero-li', '#');

    el.innerHTML = `
      <div class="orbit-grid" aria-hidden="true"></div>
      <div class="orbit-marks" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="orbit-top" aria-hidden="true">
        <span class="orbit-status"><span class="avail-dot"></span>Open to backend roles</span>
        <span>Surat · IN</span>
      </div>
      <div class="orbit-stage">
        <svg class="orbit-ring" viewBox="-102 -152 204 304" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="0" cy="0" rx="100" ry="150"/>
          <circle class="sat" r="2.4"><animateMotion dur="64s" repeatCount="indefinite" path="M0,-150 A100,150 0 1,1 0,150 A100,150 0 1,1 0,-150"/></circle>
        </svg>
        <div class="orbit-core" role="group" aria-label="Gaurav Ghoghari, PHP and Laravel backend engineer" translate="no">
          <p class="orbit-first">Gaurav</p>
          <p class="orbit-last">Ghoghari</p>
          <p class="orbit-role">PHP &amp; Laravel Backend Engineer</p>
        </div>
        ${NODES.map((n, i) => `
        <a class="orbit-node" href="#${n.id}" data-node="${n.id}" aria-label="${n.label}"
           style="--i:${i};--ux:${n.ux};--uy:${n.uy};--s:${n.size}px;--fd:${n.fd}s;--fo:${n.fo}s;--fx:${n.fx}px;--fy:${n.fy}px;--depth:${(0.6 + i * 0.18).toFixed(2)}">
          <span class="orbit-float">
            <span class="orbit-bubble">${ICONS[n.id]}</span>
            <span class="orbit-n" aria-hidden="true">${n.n}</span>
            <span class="orbit-label" aria-hidden="true">${n.label}</span>
          </span>
        </a>`).join('')}
      </div>
      <p class="orbit-hint" aria-hidden="true">Tap a node to open it</p>
      <nav class="orbit-links" aria-label="Quick links">
        <a href="${cv}" target="_blank" rel="noopener noreferrer">CV</a>
        <a href="${mail}">Email</a>
        <a href="${li}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>`;
    return el;
  };

  const radiusFor = (x, y) =>
    Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 12;

  const nodeCenter = id => {
    const node = orbit && orbit.querySelector(`[data-node="${id}"] .orbit-bubble`);
    if (!node) return { x: innerWidth / 2, y: innerHeight * 0.47 };
    const r = node.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const stopAnim = () => {
    if (anim) { anim.cancel(); anim = null; }
  };

  const runReveal = (x, y, from, to, ms) => {
    stopAnim();
    if (!shell || !shell.animate || reduced()) return Promise.resolve();
    anim = shell.animate(
      [
        { clipPath: `circle(${from}px at ${x}px ${y}px)` },
        { clipPath: `circle(${to}px at ${x}px ${y}px)` }
      ],
      { duration: ms, easing: 'cubic-bezier(0.22, 0.8, 0.2, 1)', fill: 'both' }
    );
    return anim.finished.catch(() => {});
  };

  const activePaneId = () => {
    const sec = leaf && leaf.querySelector('.page.is-m-active');
    return sec ? sec.id : 'opening';
  };

  const updateCount = () => {
    if (!mounted) return;
    const nodeId = paneToNode(activePaneId());
    lastNodeId = nodeId;
    const idx = NODES.findIndex(n => n.id === nodeId);
    const count = document.querySelector('.orbit-count');
    if (count && idx > -1) count.textContent = `${NODES[idx].n} / 05`;
  };

  const focusPane = () => {
    const pane = leaf && leaf.querySelector('.page.is-m-active');
    const heading = pane && pane.querySelector('h1, h2');
    if (!heading) return;
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  };

  const gotoPane = id => {
    const link = document.querySelector(`.index a[href="#${id}"]`);
    if (link) link.click();
  };

  const openPane = (id, fromEl) => {
    if (state !== 'home') return;
    const node = orbit.querySelector(`[data-node="${id}"]`);
    const start = () => {
      const c = nodeCenter(id);
      lastNodeId = id;
      if (!pushed) {
        history.pushState(null, '', `#${id}`);
        pushed = true;
      }
      gotoPane(id);
      updateCount();
      setState('opening');
      const finish = () => {
        stopAnim();
        setState('pane');
        focusPane();
      };
      runReveal(c.x, c.y, 0, radiusFor(c.x, c.y), 560).then(finish);
      if (reduced()) finish();
    };
    if (node && !reduced()) {
      orbit.setAttribute('data-fire', id);
      node.classList.add('is-firing');
      setTimeout(() => {
        node.classList.remove('is-firing');
        start();
      }, 520);
    } else {
      start();
    }
    hideHint();
    void fromEl;
  };

  const goHome = ({ animate }) => {
    if (state === 'home' || state === 'closing') return Promise.resolve();
    const nodeId = paneToNode(activePaneId());
    const c = nodeCenter(nodeId);
    const finish = () => {
      stopAnim();
      setState('home');
      const node = orbit.querySelector(`[data-node="${nodeId}"]`);
      if (node) node.focus({ preventScroll: true });
    };
    if (!animate || reduced()) {
      finish();
      return Promise.resolve();
    }
    setState('closing');
    return runReveal(c.x, c.y, radiusFor(c.x, c.y), 0, 460).then(finish);
  };

  // In-app back button: animate home first, then pop the history entry silently.
  const backFromUi = () => {
    goHome({ animate: true }).then(() => {
      if (pushed) {
        pushed = false;
        ignorePops += 1;
        history.back();
      } else if (location.hash) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    });
  };

  const hideHint = () => {
    const hint = orbit && orbit.querySelector('.orbit-hint');
    if (hint) hint.classList.add('is-gone');
  };

  const buildTopbarExtras = () => {
    const id = document.querySelector('.m-top-id');
    const meta = document.querySelector('.m-top-meta');
    if (id && !id.querySelector('.orbit-back')) {
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'orbit-back';
      back.setAttribute('aria-label', 'Back to the section map');
      back.innerHTML = ARROW_BACK + '<span>Map</span>';
      back.addEventListener('click', backFromUi);
      id.prepend(back);
    }
    if (meta && !meta.querySelector('.orbit-count')) {
      const count = document.createElement('span');
      count.className = 'orbit-count';
      count.setAttribute('aria-hidden', 'true');
      meta.prepend(count);
    }
  };

  const removeTopbarExtras = () => {
    document.querySelectorAll('.orbit-back, .orbit-count').forEach(n => n.remove());
  };

  // Gentle parallax: the node field leans a few px away from the finger.
  const tick = () => {
    raf = 0;
    tilt.x += (tilt.tx - tilt.x) * 0.12;
    tilt.y += (tilt.ty - tilt.y) * 0.12;
    if (orbit) {
      orbit.style.setProperty('--px', tilt.x.toFixed(3));
      orbit.style.setProperty('--py', tilt.y.toFixed(3));
    }
    if (Math.abs(tilt.tx - tilt.x) > 0.002 || Math.abs(tilt.ty - tilt.y) > 0.002) {
      raf = requestAnimationFrame(tick);
    }
  };
  const aim = (x, y) => {
    tilt.tx = x;
    tilt.ty = y;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const mount = () => {
    if (mounted || !deckReady()) return;
    shell = document.querySelector('.shell');
    leaf = document.querySelector('main.leaf');
    if (!shell || !leaf) return;

    orbit = build();
    document.body.appendChild(orbit);
    buildTopbarExtras();
    mounted = true;

    const hash = location.hash.slice(1);
    const deepLinked = hash && hash !== 'opening';
    if (deepLinked) {
      setState('pane');
      updateCount();
    } else {
      setState('home');
    }

    on(orbit, 'click', e => {
      const a = e.target.closest('.orbit-node');
      if (!a) return;
      e.preventDefault();
      openPane(a.dataset.node, a);
    });

    if (!reduced()) {
      on(orbit, 'pointermove', e => {
        if (state !== 'home') return;
        aim(
          (e.clientX / innerWidth - 0.5) * -2,
          (e.clientY / innerHeight - 0.5) * -2
        );
      }, { passive: true });
      const rest = () => aim(0, 0);
      on(orbit, 'pointerup', rest);
      on(orbit, 'pointercancel', rest);
      on(orbit, 'pointerleave', rest);
    }

    on(window, 'popstate', () => {
      if (ignorePops > 0) {
        ignorePops -= 1;
        return;
      }
      const target = location.hash.slice(1);
      if (state === 'pane' || state === 'opening') {
        if (!target || target === 'opening') {
          pushed = false;
          goHome({ animate: false });
        }
      } else if (state === 'home' && target && target !== 'opening') {
        gotoPane(paneToNode(target));
        updateCount();
        setState('pane');
      }
    });

    on(window, 'keydown', e => {
      if (state !== 'home' || e.metaKey || e.ctrlKey || e.altKey) return;
      const idx = Number(e.key) - 1;
      const map = ['opening', 'journal', 'accounts', 'balance', 'open-account'];
      if (idx >= 0 && idx < map.length) {
        e.preventDefault();
        openPane(map[idx]);
      }
    });

    observer = new MutationObserver(updateCount);
    observer.observe(leaf, { attributes: true, attributeFilter: ['class'], subtree: true });

    requestAnimationFrame(() => orbit.classList.add('is-ready'));
  };

  const unmount = () => {
    if (!mounted) return;
    cleanup.splice(0).forEach(fn => fn());
    if (observer) { observer.disconnect(); observer = null; }
    stopAnim();
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    removeTopbarExtras();
    if (orbit) { orbit.remove(); orbit = null; }
    if (leaf) leaf.inert = false;
    if (shell) shell.inert = false;
    delete root.dataset.orbit;
    mounted = false;
    pushed = false;
    ignorePops = 0;
  };

  const sync = () => {
    if (mq.matches) {
      // main.js flips data-mobile-deck in its own listener; wait one frame.
      requestAnimationFrame(mount);
    } else {
      unmount();
    }
  };

  const init = () => {
    sync();
    if (mq.addEventListener) mq.addEventListener('change', sync);
    else mq.addListener(sync);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
