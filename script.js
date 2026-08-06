/* ============================================
   MVISION MARKETING — Production Interactions
   Aurora · Gold Dust · Logo Morph · Cursor Light
   60 FPS · Vanilla JS
   ============================================ */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  /* ------------------------------------------
     AURORA BACKGROUND — Living ink flow
     Black ↔ Gold with blue traces at seams
     ------------------------------------------ */
  const auroraCanvas = document.getElementById('auroraCanvas');
  if (auroraCanvas && !reducedMotion) {
    const ctx = auroraCanvas.getContext('2d', { alpha: false });
    let aw, ah, aTime = 0;
    let aRaf = 0;

    const ribbons = [
      { x: 0.18, y: 0.28, rx: 0.55, ry: 0.42, hue: 48, speed: 0.00011, phase: 0 },
      { x: 0.72, y: 0.55, rx: 0.48, ry: 0.38, hue: 46, speed: 0.00009, phase: 1.8 },
      { x: 0.42, y: 0.72, rx: 0.50, ry: 0.35, hue: 50, speed: 0.00013, phase: 3.4 },
      { x: 0.55, y: 0.22, rx: 0.40, ry: 0.45, hue: 44, speed: 0.00008, phase: 5.1 },
      { x: 0.28, y: 0.48, rx: 0.35, ry: 0.30, hue: 200, speed: 0.0001, phase: 2.2, blue: true }
    ];

    function resizeAurora() {
      aw = window.innerWidth;
      ah = window.innerHeight;
      auroraCanvas.width = aw * dpr;
      auroraCanvas.height = ah * dpr;
      auroraCanvas.style.width = aw + 'px';
      auroraCanvas.style.height = ah + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawAurora(t) {
      aTime = t;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, aw, ah);

      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < ribbons.length; i++) {
        const r = ribbons[i];
        const px = (r.x + Math.sin(t * r.speed + r.phase) * 0.12) * aw;
        const py = (r.y + Math.cos(t * r.speed * 0.85 + r.phase * 1.3) * 0.1) * ah;
        const rx = r.rx * aw * (0.9 + Math.sin(t * r.speed * 0.6 + r.phase) * 0.12);
        const ry = r.ry * ah * (0.9 + Math.cos(t * r.speed * 0.7 + r.phase) * 0.1);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, Math.max(rx, ry));
        if (r.blue) {
          grad.addColorStop(0, 'rgba(46, 168, 255, 0.07)');
          grad.addColorStop(0.35, 'rgba(46, 168, 255, 0.03)');
          grad.addColorStop(1, 'rgba(46, 168, 255, 0)');
        } else {
          const alpha = 0.11 + Math.sin(t * r.speed * 2 + r.phase) * 0.03;
          grad.addColorStop(0, `rgba(255, 213, 74, ${alpha})`);
          grad.addColorStop(0.4, `rgba(232, 197, 71, ${alpha * 0.45})`);
          grad.addColorStop(0.7, `rgba(201, 162, 39, ${alpha * 0.15})`);
          grad.addColorStop(1, 'rgba(255, 213, 74, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(px, py, rx, ry, Math.sin(t * r.speed * 0.4 + r.phase) * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft seam blue traces where gold meets black
      ctx.globalCompositeOperation = 'screen';
      const seamX = aw * (0.5 + Math.sin(t * 0.00007) * 0.2);
      const seamY = ah * (0.45 + Math.cos(t * 0.00009) * 0.15);
      const seamGrad = ctx.createRadialGradient(seamX, seamY, 0, seamX, seamY, aw * 0.25);
      seamGrad.addColorStop(0, 'rgba(46, 168, 255, 0.04)');
      seamGrad.addColorStop(0.5, 'rgba(46, 168, 255, 0.015)');
      seamGrad.addColorStop(1, 'rgba(46, 168, 255, 0)');
      ctx.fillStyle = seamGrad;
      ctx.fillRect(0, 0, aw, ah);

      ctx.globalCompositeOperation = 'source-over';
      aRaf = requestAnimationFrame(drawAurora);
    }

    resizeAurora();
    aRaf = requestAnimationFrame(drawAurora);
    window.addEventListener('resize', resizeAurora, { passive: true });
  } else if (auroraCanvas) {
    auroraCanvas.style.background = '#050505';
  }

  /* ------------------------------------------
     GOLD DUST — Ultra-fine metallic powder
     Multiple depth layers · sparkle · rotation
     ------------------------------------------ */
  const dustCanvas = document.getElementById('dustCanvas');
  if (dustCanvas && !reducedMotion) {
    const dctx = dustCanvas.getContext('2d');
    let dw, dh;
    let particles = [];
    let dRaf = 0;

    function resizeDust() {
      dw = window.innerWidth;
      dh = window.innerHeight;
      dustCanvas.width = dw * dpr;
      dustCanvas.height = dh * dpr;
      dustCanvas.style.width = dw + 'px';
      dustCanvas.style.height = dh + 'px';
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initDust();
    }

    function createGrain(layer) {
      const depth = layer; // 0 near, 1 mid, 2 far
      const sizeBase = depth === 0 ? 1.6 : depth === 1 ? 1.0 : 0.45;
      return {
        x: Math.random() * dw,
        y: Math.random() * dh,
        size: sizeBase * (0.5 + Math.random() * 0.9),
        vx: (Math.random() - 0.5) * (0.08 + depth * 0.04),
        vy: (Math.random() - 0.5) * (0.05 + depth * 0.03) - 0.02 * (1 - depth * 0.3),
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.008,
        alpha: 0.08 + Math.random() * (depth === 0 ? 0.45 : depth === 1 ? 0.28 : 0.15),
        sparkle: Math.random(),
        life: Math.random() * 1000,
        layer: depth,
        gold: Math.random() > 0.18
      };
    }

    function initDust() {
      const area = dw * dh;
      const countNear = Math.min(Math.floor(area / 14000), 70);
      const countMid = Math.min(Math.floor(area / 9000), 110);
      const countFar = Math.min(Math.floor(area / 7000), 140);
      particles = [];
      for (let i = 0; i < countNear; i++) particles.push(createGrain(0));
      for (let i = 0; i < countMid; i++) particles.push(createGrain(1));
      for (let i = 0; i < countFar; i++) particles.push(createGrain(2));
    }

    function drawDust() {
      dctx.clearRect(0, 0, dw, dh);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.life += 0.016;

        if (p.x < -8) p.x = dw + 8;
        if (p.x > dw + 8) p.x = -8;
        if (p.y < -8) p.y = dh + 8;
        if (p.y > dh + 8) p.y = -8;

        const pulse = 0.65 + 0.35 * Math.sin(p.life * (1.2 + p.sparkle));
        let a = p.alpha * pulse;

        // Gentle sparkle for brighter grains
        if (p.sparkle > 0.82 && Math.sin(p.life * 3.5 + p.sparkle * 10) > 0.92) {
          a = Math.min(1, a * 2.4);
        }

        const r = p.gold ? 255 : 245;
        const g = p.gold ? 213 : 230;
        const b = p.gold ? 74 : 215;

        dctx.save();
        dctx.translate(p.x, p.y);
        dctx.rotate(p.rot);

        // Irregular soft grain (not circle)
        const sx = p.size * (1.0 + 0.25 * Math.sin(p.life * 0.8));
        const sy = p.size * (0.55 + 0.2 * Math.cos(p.life * 1.1));
        dctx.beginPath();
        dctx.ellipse(0, 0, sx, sy, 0, 0, Math.PI * 2);
        dctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        dctx.fill();

        // Soft halo for near-layer bright particles
        if (p.layer === 0 && a > 0.25) {
          dctx.beginPath();
          dctx.ellipse(0, 0, sx * 2.8, sy * 2.2, 0, 0, Math.PI * 2);
          dctx.fillStyle = `rgba(${r},${g},${b},${a * 0.12})`;
          dctx.fill();
        }

        dctx.restore();
      }

      dRaf = requestAnimationFrame(drawDust);
    }

    resizeDust();
    dRaf = requestAnimationFrame(drawDust);
    window.addEventListener('resize', resizeDust, { passive: true });
  }

  /* ------------------------------------------
     HEADER + LOGO TEXT MORPH
     Text detaches from hero → centered header
     ------------------------------------------ */
  const header = document.getElementById('header');
  const logoText = document.getElementById('logoText');
  const headerTitle = document.getElementById('headerTitle');
  const hero = document.getElementById('hero');
  const scrollHint = document.getElementById('scrollHint');
  const logoLink = document.getElementById('logoLink');

  let logoDetached = false;
  let scrollTicking = false;

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const heroH = hero ? hero.offsetHeight : window.innerHeight;
    const threshold = Math.min(heroH * 0.26, 220);

    if (header) {
      if (y > 36) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }

    if (logoText) {
      if (y > threshold && !logoDetached) {
        logoDetached = true;
        logoText.classList.add('is-detached');
        if (headerTitle) {
          headerTitle.style.opacity = '1';
          headerTitle.setAttribute('aria-hidden', 'false');
        }
        if (scrollHint) scrollHint.classList.add('is-hidden');
      } else if (y <= threshold && logoDetached) {
        logoDetached = false;
        logoText.classList.remove('is-detached');
        if (headerTitle) {
          headerTitle.style.opacity = '0';
          headerTitle.setAttribute('aria-hidden', 'true');
        }
        if (scrollHint) scrollHint.classList.remove('is-hidden');
      }
    }

    scrollTicking = false;
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      requestAnimationFrame(onScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  onScroll();

  /* ------------------------------------------
     CATEGORY CARDS — Staggered reveal + cursor light
     ------------------------------------------ */
  const cards = document.querySelectorAll('.cat-card');

  if (cards.length) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-index') || '0', 10);
            const delay = idx * 70;
            setTimeout(function () {
              entry.target.classList.add('is-visible');
            }, delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
    );

    cards.forEach(function (card) {
      io.observe(card);

      // Cursor-following light
      const light = card.querySelector('.cat-card-light');
      if (light && !reducedMotion) {
        card.addEventListener('pointermove', function (e) {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          light.style.left = x + 'px';
          light.style.top = y + 'px';
        }, { passive: true });

        card.addEventListener('pointerleave', function () {
          light.style.opacity = '0';
        }, { passive: true });

        card.addEventListener('pointerenter', function () {
          light.style.opacity = '1';
        }, { passive: true });
      }
    });
  }

  /* ------------------------------------------
     MOBILE MENU
     ------------------------------------------ */
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (menuBtn && mobileNav) {
    function closeMenu() {
      menuBtn.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open menu');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function openMenu() {
      menuBtn.classList.add('active');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'Close menu');
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    menuBtn.addEventListener('click', function () {
      if (mobileNav.classList.contains('open')) closeMenu();
      else openMenu();
    });

    mobileNav.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) closeMenu();
    });
  }

  /* ------------------------------------------
     EXPLORE BUTTONS — smooth scroll to categories
     ------------------------------------------ */
  function scrollToCategories(e) {
    if (e) e.preventDefault();
    const target = document.getElementById('categories');
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  const exploreBtn = document.getElementById('exploreBtn');
  const ctaExploreBtn = document.getElementById('ctaExploreBtn');
  if (exploreBtn) exploreBtn.addEventListener('click', scrollToCategories);
  if (ctaExploreBtn) ctaExploreBtn.addEventListener('click', scrollToCategories);

  /* ------------------------------------------
     SEARCH — polish
     ------------------------------------------ */
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (searchInput) searchInput.blur();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') searchInput.blur();
    });
  }

  /* ------------------------------------------
     LIQUID BUTTON — subtle 3D tilt on pointer
     ------------------------------------------ */
  if (!reducedMotion) {
    document.querySelectorAll('.btn-liquid').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        btn.style.transform = `translateY(-3px) scale(1.03) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
      });

      btn.addEventListener('pointerleave', function () {
        btn.style.transform = '';
      });

      btn.addEventListener('pointerdown', function () {
        btn.style.transform = 'translateY(0) scale(0.975)';
      });
    });
  }

  /* ------------------------------------------
     PAGE READY
     ------------------------------------------ */
  window.addEventListener('load', function () {
    document.body.classList.add('is-ready');
  });

})();

/* ============================================
   LIVE SEARCH + DROPDOWN
   ============================================ */
(function () {
  const SEARCH_DATA = [
    { name: 'Manta Ray', type: 'CODM Account', url: 'pages/codm-accounts.html' },
    { name: 'Mythic QQ9', type: 'CODM Account', url: 'pages/codm-accounts.html' },
    { name: 'Ghost Plasma', type: 'CODM Account', url: 'pages/codm-accounts.html' },
    { name: 'Medium Accounts', type: 'Social Media', url: 'pages/social-media-accounts.html' },
    { name: 'Instagram Growth', type: 'Boosting', url: 'pages/social-media-boosting.html' },
    { name: 'Logo Design', type: 'Graphic Design', url: 'pages/graphic-design.html' },
    { name: 'Landing Page', type: 'Web Development', url: 'pages/web-development.html' },
    { name: 'Temp SMS Number', type: 'Numbers', url: 'pages/temporary-numbers.html' },
    { name: 'Permanent Line', type: 'Numbers', url: 'pages/permanent-numbers.html' },
    { name: 'Gaming Headset', type: 'Accessories', url: 'pages/gaming-accessories.html' },
    { name: 'Wireless Earbuds', type: 'Gadgets', url: 'pages/gadgets.html' },
    { name: 'Legendary Loadout', type: 'CODM Account', url: 'pages/codm-accounts.html' },
    { name: 'TikTok Boost', type: 'Boosting', url: 'pages/social-media-boosting.html' },
    { name: 'Brand Identity', type: 'Graphic Design', url: 'pages/graphic-design.html' }
  ];

  const input = document.getElementById('searchInput');
  const dropdown = document.getElementById('searchDropdown');
  const searchWrap = document.getElementById('searchWrap');
  const searchToggle = document.getElementById('searchToggle');
  const searchForm = document.getElementById('searchForm');

  if (!input || !dropdown) return;

  function renderSuggestions(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      return;
    }
    const matches = SEARCH_DATA.filter(function (item) {
      return item.name.toLowerCase().indexOf(q) !== -1 || item.type.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 8);

    if (!matches.length) {
      dropdown.innerHTML = '<div class="search-suggestion" style="cursor:default;opacity:0.6">No results</div>';
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches.map(function (item) {
      return '<a class="search-suggestion" href="' + item.url + '" role="option">' +
        '<span>' + item.name + '</span>' +
        '<span class="search-suggestion-type">' + item.type + '</span></a>';
    }).join('');
    dropdown.hidden = false;
  }

  input.addEventListener('input', function () {
    renderSuggestions(input.value);
  });

  input.addEventListener('focus', function () {
    if (input.value.trim()) renderSuggestions(input.value);
    if (searchWrap) searchWrap.classList.add('is-expanded');
  });

  document.addEventListener('click', function (e) {
    if (searchForm && !searchForm.contains(e.target)) {
      dropdown.hidden = true;
      if (searchWrap && document.getElementById('header').classList.contains('scrolled')) {
        searchWrap.classList.remove('is-expanded');
      }
    }
  });

  if (searchToggle) {
    searchToggle.addEventListener('click', function (e) {
      e.preventDefault();
      if (searchWrap) {
        searchWrap.classList.add('is-expanded');
        input.focus();
      }
    });
  }
})();

/* ============================================
   FLOAT CONTACT
   ============================================ */
(function () {
  const toggle = document.getElementById('floatToggle');
  const panel = document.getElementById('floatPanel');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', function () {
    const open = !panel.hidden;
    panel.hidden = open;
    toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
  });

  document.addEventListener('click', function (e) {
    const root = document.getElementById('floatContact');
    if (root && !root.contains(e.target)) {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ============================================
   FILTER DRAWER (marketplace pages)
   ============================================ */
(function () {
  const toggle = document.getElementById('filterToggle');
  const drawer = document.getElementById('filterDrawer');
  const overlay = document.getElementById('filterOverlay');
  if (!toggle || !drawer) return;

  function close() {
    drawer.classList.remove('is-open');
    if (overlay) overlay.hidden = true;
    document.body.style.overflow = '';
  }

  function open() {
    drawer.classList.add('is-open');
    if (overlay) overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  toggle.addEventListener('click', function () {
    if (drawer.classList.contains('is-open')) close();
    else open();
  });

  if (overlay) overlay.addEventListener('click', close);
})();

/* ============================================
   REUSABLE CONTACT LINKS
   Sets WhatsApp prefilled message from data-product
   ============================================ */
(function () {
  document.querySelectorAll('[data-contact-product]').forEach(function (el) {
    const name = el.getAttribute('data-contact-product') || 'your product';
    const msg = encodeURIComponent('Hello MVISION MARKETING, I am interested in: ' + name);
    const wa = el.querySelector('.contact-wa, .float-wa, a[href*="wa.me"]');
    if (wa) wa.href = 'https://wa.me/2349019168252?text=' + msg;
  });
})();
