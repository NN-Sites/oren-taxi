(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => calm.matches || root.classList.contains('a-motion');

  // פתיחה ישירה מהמחשב (בלי שרת): מוסיפים index.html לקישורים פנימיים
  if (location.protocol === 'file:') {
    $$('a[href]').forEach((a) => {
      const h = a.getAttribute('href');
      if (/^(?![a-z]+:|#|\/\/)/i.test(h) && /(^|\/)(#.*)?$/.test(h)) {
        a.setAttribute('href', h.replace(/(#.*)?$/, 'index.html$1'));
      }
    });
  }

  /* ---------- כותרת ותפריט ---------- */
  const burger = $('.burger');
  const setMenu = (open) => {
    root.classList.toggle('menu-open', open);
    burger?.setAttribute('aria-expanded', String(open));
  };
  burger?.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (root.classList.contains('menu-open') && !e.target.closest('.top')) setMenu(false);
  });

  // מעבר שפה שומר על המקום בדף
  $$('.lang a').forEach((a) => a.addEventListener('click', () => {
    if (current) a.hash = current;
  }));

  /* ---------- גלילה ---------- */
  const progress = $('.progress');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    root.classList.toggle('scrolled', scrollY > 24);
    root.classList.toggle('scrolled-far', scrollY > innerHeight);
    if (progress) {
      const r = progress.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.25)));
      progress.style.setProperty('--p', still() ? 1 : p.toFixed(3));
    }
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  // סימון האזור הנוכחי בניווט
  let current = '';
  const navLinks = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        current = en.target.id === 'top' ? '' : `#${en.target.id}`;
        navLinks.forEach((a) => {
          if (a.getAttribute('href') === current) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section[id]').forEach((s) => spy.observe(s));

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        reveal.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-reveal]').forEach((el) => reveal.observe(el));

    // אנימציות נעצרות כשהן מחוץ למסך
    const pause = new IntersectionObserver((entries) => {
      entries.forEach((en) => en.target.classList.toggle('paused', !en.isIntersecting));
    });
    $$('[data-pause]').forEach((el) => pause.observe(el));
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('in'));
  }

  // אפקט זרקור על כרטיסים
  if (matchMedia('(hover: hover)').matches) {
    $$('.card').forEach((card) => card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  /* ---------- טופס הזמנה ---------- */
  const form = $('#book');
  if (form) {
    const msg = JSON.parse(form.dataset.msg);
    const airport = form.dataset.airport;
    const preview = $('[data-preview]');
    const field = (n) => form.elements.namedItem(n);
    const now = new Date();
    const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    field('date').min = today;

    const compose = () => {
      const out = [msg.hello];
      ['from', 'to', 'date', 'time', 'pax', 'bags', 'name', 'notes'].forEach((n) => {
        let v = field(n).value.trim();
        if (!v) return;
        if (n === 'date') v = v.split('-').reverse().join('.');
        out.push(`• ${msg[n]}: ${v}`);
      });
      out.push(msg.thanks);
      return out.join('\n');
    };
    const update = () => { preview.textContent = compose(); };

    const check = (n) => {
      const el = field(n);
      const bad = !el.value.trim();
      el.setAttribute('aria-invalid', String(bad));
      $(`#err-${n}`).textContent = bad ? el.dataset.error : '';
      return !bad;
    };

    form.addEventListener('input', (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.id.slice(2));
      update();
    });
    form.addEventListener('change', update);

    $$('[data-fill]', form).forEach((b) => b.addEventListener('click', () => {
      const dir = b.dataset.fill;
      const other = dir === 'to' ? 'from' : 'to';
      field(dir).value = airport;
      if (field(other).value === airport) field(other).value = '';
      [dir, other].forEach((n) => {
        if (field(n).getAttribute('aria-invalid') === 'true') check(n);
      });
      update();
      field(other).focus();
    }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = ['from', 'to'].filter((n) => !check(n));
      if (bad.length) { field(bad[0]).focus(); return; }
      const url = `${form.action}?text=${encodeURIComponent(compose())}`;
      const win = window.open(url, '_blank');
      if (win) win.opener = null;
      else location.href = url;
    });
    update();
  }

  /* ---------- תפריט נגישות ---------- */
  const panel = $('#a11y');
  const opener = $('.fab-a11y');
  const KEY = 'oren-a11y';
  const SIZES = [100, 112.5, 125, 140];
  const TOGGLES = ['contrast', 'gray', 'links', 'font', 'motion', 'cursor'];
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { prefs = {}; }

  const apply = () => {
    const size = Math.min(SIZES.length - 1, Math.max(0, prefs.size || 0));
    root.style.fontSize = size ? `${SIZES[size]}%` : '';
    root.classList.toggle('a-big', size >= 1);
    TOGGLES.forEach((t) => root.classList.toggle(`a-${t}`, !!prefs[t]));
    $$('[data-toggle]', panel).forEach((b) => b.setAttribute('aria-pressed', String(!!prefs[b.dataset.toggle])));
    $('#a11y-size').textContent = `${Math.round(SIZES[size])}%`;
    $$('svg.map').forEach((s) => (still() ? s.pauseAnimations() : s.unpauseAnimations()));
    onScroll();
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* מצב פרטי */ }
    apply();
  };
  const setPanel = (open, refocus = true) => {
    panel.hidden = !open;
    opener.setAttribute('aria-expanded', String(open));
    if (open) $('.x-btn', panel).focus();
    else if (refocus) opener.focus();
  };

  if (panel && opener) {
    opener.addEventListener('click', () => setPanel(panel.hidden));
    $('.x-btn', panel).addEventListener('click', () => setPanel(false));
    panel.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.toggle) prefs[b.dataset.toggle] = !prefs[b.dataset.toggle];
      else if (b.dataset.size) prefs.size = Math.min(SIZES.length - 1, Math.max(0, (prefs.size || 0) + Number(b.dataset.size)));
      else if (b.hasAttribute('data-reset')) prefs = {};
      else return;
      save();
    });
    document.addEventListener('click', (e) => {
      if (!panel.hidden && !panel.contains(e.target) && !opener.contains(e.target)) setPanel(false, false);
    });
    apply();
    calm.addEventListener?.('change', apply);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (panel && !panel.hidden) setPanel(false);
    if (root.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
  });
})();
