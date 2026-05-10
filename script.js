/* ==================================================
   GALIL STUDIO · script.js
   Header scroll · mobile nav · reveal on scroll
   3D tilt · counter · scroll progress · contact form
   ================================================== */

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header on scroll ---------- */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('progress-bar');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (y / h) * 100 : 0;
      progressBar.style.width = pct.toFixed(2) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  let menuOpen = false;

  const setMenu = (open) => {
    menuOpen = open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'סגור תפריט' : 'פתח תפריט');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (toggle) {
    toggle.addEventListener('click', () => setMenu(!menuOpen));
  }
  document.querySelectorAll('[data-mn]').forEach(a => {
    a.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) setMenu(false);
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // small stagger when multiple in view
          const delay = Math.min(i * 60, 300);
          setTimeout(() => entry.target.classList.add('is-visible'), delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Counter ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const dur = 1600;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toString();
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toString() + '+';
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          animateCount(en.target);
          cio.unobserve(en.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(c => cio.observe(c));
  } else {
    counters.forEach(c => c.textContent = c.dataset.count + '+');
  }

  /* ---------- Hero 3D tilt (desktop only) ---------- */
  const figure = document.getElementById('hero-figure-inner');
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (figure && supportsHover && !reduceMotion) {
    const hero = document.querySelector('.hero');
    let rafId = null;
    let targetRX = 0, targetRY = 0, curRX = 0, curRY = 0;

    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top) / rect.height - 0.5;
      // RTL — invert X axis a touch for a nicer feel
      targetRY = cx * 12;
      targetRX = -cy * 8;
      if (!rafId) rafId = requestAnimationFrame(loop);
    };
    const loop = () => {
      curRX += (targetRX - curRX) * 0.08;
      curRY += (targetRY - curRY) * 0.08;
      figure.style.transform = `rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg)`;
      if (Math.abs(targetRX - curRX) > 0.05 || Math.abs(targetRY - curRY) > 0.05) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    };
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', () => {
      targetRX = 0; targetRY = 0;
      if (!rafId) rafId = requestAnimationFrame(loop);
    });
  }

  /* ---------- Scroll-driven parallax for project images ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const imgs = document.querySelectorAll('.project-img img, .about-photo img');
    const visible = new Set();

    const ioImg = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      });
    }, { threshold: 0 });
    imgs.forEach(i => ioImg.observe(i));

    let ticking = false;
    const tick = () => {
      visible.forEach(img => {
        const rect = img.getBoundingClientRect();
        const winH = window.innerHeight;
        const center = rect.top + rect.height / 2;
        const offset = ((center - winH / 2) / winH) * 18;
        img.style.setProperty('--shift', offset.toFixed(2) + 'px');
        img.style.transform = `translateY(${offset.toFixed(2)}px) scale(1.06)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(tick); ticking = true; }
    }, { passive: true });
  }

  /* ---------- Contact form: open WhatsApp with prefilled message ---------- */
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const type = (data.get('type') || '').toString().trim();
      const msg  = (data.get('message') || '').toString().trim();

      if (!name || !phone) {
        note.textContent = 'אנא מלאו שם וטלפון לפני השליחה.';
        note.style.color = '#7a3a1f';
        const missing = !name ? form.querySelector('#f-name') : form.querySelector('#f-phone');
        missing && missing.focus();
        return;
      }

      const lines = [
        'היי גליל סטודיו 👋',
        '',
        `שם: ${name}`,
        `טלפון: ${phone}`,
        email ? `אימייל: ${email}` : null,
        `סוג פרויקט: ${type}`,
        '',
        msg ? msg : 'אשמח שתחזרו אליי לתאום פגישה.'
      ].filter(Boolean).join('\n');

      const url = 'https://wa.me/972508276550?text=' + encodeURIComponent(lines);
      note.textContent = 'נפתחת שיחה בוואטסאפ — לחצו שלח כדי להשלים.';
      note.style.color = '#1a1611';
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- Smooth-scroll polish for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = (header && header.offsetHeight) || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH + 1;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

})();
