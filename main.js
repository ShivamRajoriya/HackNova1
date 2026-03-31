/* =========================================
   HACKNOVA 2026 — MAIN JAVASCRIPT
   ========================================= */

'use strict';

// ==========================================
// DOM READY
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initCountdown();
  initParticles();
  initScrollReveal();
  initFAQ();
  initActiveNavLink();
  initSmoothScrollCTAs();
});

// ==========================================
// NAVBAR — scroll-aware sticky
// ==========================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once
}

// ==========================================
// MOBILE NAV TOGGLE
// ==========================================
function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  const open = () => {
    menu.classList.add('open');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    menu.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.contains('open');
    isOpen ? close() : open();
  });

  // close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', close);
  });

  // close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && menu.classList.contains('open')) {
      close();
    }
  });

  // close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      close();
      toggle.focus();
    }
  });

  // Reference navbar for outside-click detection
  const navbar = document.getElementById('navbar');
}

// ==========================================
// COUNTDOWN TIMER
// ==========================================
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Target: April 14, 2026 at 23:59:59 local time
  const target = new Date('2026-04-14T23:59:59');

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const animateTick = (el, newVal) => {
    const current = el.textContent;
    if (current !== newVal) {
      el.classList.add('tick');
      el.textContent = newVal;
      setTimeout(() => el.classList.remove('tick'), 200);
    }
  };

  const tick = () => {
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
      // Registration closed
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      const wrapper = document.querySelector('.countdown-wrapper');
      if (wrapper) {
        const label = wrapper.querySelector('.countdown-label');
        if (label) label.textContent = 'Registration is now closed';
      }
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    animateTick(daysEl, pad(days));
    animateTick(hoursEl, pad(hours));
    animateTick(minsEl, pad(mins));
    animateTick(secsEl, pad(secs));
  };

  tick(); // immediate
  setInterval(tick, 1000);
}

// ==========================================
// FLOATING PARTICLES
// ==========================================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const count = 30;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 3 + 1;
    const left = Math.random() * 100;
    const dur = Math.random() * 15 + 10;
    const delay = Math.random() * 20;
    const hue = Math.random() > 0.5 ? '240' : '188'; // indigo or teal
    const sat = Math.random() > 0.5 ? '80%' : '90%';

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-duration: ${dur}s;
      animation-delay: -${delay}s;
      background: hsl(${hue}, ${sat}, 75%);
      opacity: 0;
    `;

    container.appendChild(p);
  }
}

// ==========================================
// SCROLL REVEAL (Intersection Observer)
// ==========================================
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  // Immediately visible if reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  els.forEach(el => observer.observe(el));
}

// ==========================================
// FAQ ACCORDION
// ==========================================
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      items.forEach((other) => {
        if (other !== item && other.classList.contains('open')) {
          other.classList.remove('open');
          other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-answer')?.classList.remove('open');
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        answer.classList.remove('open');
      } else {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });

    // Keyboard: Enter / Space already handled by button
  });
}

// ==========================================
// ACTIVE NAV LINK (scroll spy)
// ==========================================
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      threshold: 0.35,
      rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--nav-h')} 0px -50% 0px`,
    }
  );

  sections.forEach(s => observer.observe(s));
}

// Add active nav link styles dynamically
(function addActiveLinkCSS() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active {
      color: var(--clr-indigo-light) !important;
      background: rgba(99, 102, 241, 0.1) !important;
    }
  `;
  document.head.appendChild(style);
})();

// ==========================================
// SMOOTH SCROLL CTAs (micro-interaction)
// ==========================================
function initSmoothScrollCTAs() {
  // Add ripple effect to all primary buttons
  const buttons = document.querySelectorAll('.btn-primary');

  buttons.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      // Create ripple
      const ripple = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.25);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s linear;
        pointer-events: none;
        z-index: 10;
      `;

      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Add ripple keyframe once
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleEffect {
      to { transform: scale(1); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// TRACK CARD KEYBOARD INTERACTION
// ==========================================
document.querySelectorAll('.track-card[tabindex]').forEach(card => {
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});

// ==========================================
// PARALLAX — subtle hero orbs on mouse move
// ==========================================
(function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const hero = document.querySelector('.hero');
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  const orb3 = document.querySelector('.orb-3');
  if (!hero || !orb1 || !orb2 || !orb3) return;

  let rafId = null;
  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    mouseY = (e.clientY - rect.top) / rect.height - 0.5;
  });

  const animate = () => {
    curX += (mouseX - curX) * 0.06;
    curY += (mouseY - curY) * 0.06;

    orb1.style.transform = `translate(${curX * 40}px, ${curY * 30}px)`;
    orb2.style.transform = `translate(${-curX * 30}px, ${-curY * 25}px)`;
    orb3.style.transform = `translate(${curX * 20}px, ${-curY * 20}px)`;

    rafId = requestAnimationFrame(animate);
  };

  animate();
})();

// ==========================================
// SECTION PROGRESS BAR
// ==========================================
(function initProgressBar() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 3px;
    width: 0%;
    background: linear-gradient(90deg, #6366f1, #22d3ee);
    z-index: 9999;
    transition: width 0.1s linear;
    pointer-events: none;
  `;
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-label', 'Page scroll progress');
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${scrollPercent}%`;
  }, { passive: true });
})();

// ==========================================
// REGISTER FORM MODAL (lightweight)
// ==========================================
(function initRegisterModal() {
  const modal = document.createElement('div');
  modal.id = 'register-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'modal-title');
  modal.setAttribute('hidden', '');

  modal.innerHTML = `
    <div class="modal-backdrop"></div>
    <div class="modal-box glass-card">
      <button class="modal-close" aria-label="Close registration form">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="modal-header">
        <span class="section-tag">Join HackNova 2026</span>
        <h2 id="modal-title" class="modal-title">Register <span class="gradient-text">Now</span></h2>
        <p class="modal-subtitle">Free entry · Closes April 14, 2026</p>
      </div>
      <form class="modal-form" id="register-form" novalidate>
        <div class="form-row">
          <div class="form-group">
            <label for="reg-name">Full Name <span aria-hidden="true">*</span></label>
            <input type="text" id="reg-name" name="name" placeholder="Ada Lovelace"
              autocomplete="name" required aria-required="true" />
          </div>
          <div class="form-group">
            <label for="reg-email">Email Address <span aria-hidden="true">*</span></label>
            <input type="email" id="reg-email" name="email" placeholder="ada@example.com"
              autocomplete="email" required aria-required="true" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="reg-role">Your Role <span aria-hidden="true">*</span></label>
            <select id="reg-role" name="role" required aria-required="true">
              <option value="" disabled selected>Select your role…</option>
              <option value="student">Student</option>
              <option value="professional">Working Professional</option>
              <option value="designer">Designer</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div class="form-group">
            <label for="reg-track">Preferred Track</label>
            <select id="reg-track" name="track">
              <option value="" disabled selected>Choose a track…</option>
              <option value="ai-ml">AI / ML</option>
              <option value="healthtech">HealthTech</option>
              <option value="web3">Web3</option>
              <option value="climatech">ClimaTech</option>
              <option value="undecided">Undecided</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="checkbox-label" for="reg-conduct">
            <input type="checkbox" id="reg-conduct" name="conduct" required aria-required="true" />
            <span>I agree to the <a href="#" target="_blank" rel="noopener">Code of Conduct</a></span>
          </label>
        </div>
        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center;" id="modal-submit-btn">
          <span>Secure My Spot</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </form>
      <div class="modal-success" id="modal-success" hidden>
        <p class="success-icon" aria-hidden="true">🎉</p>
        <h3>You're Registered!</h3>
        <p>Check your inbox for a confirmation email. Welcome to HackNova 2026!</p>
      </div>
    </div>
  `;

  // Modal styles
  const modalStyle = document.createElement('style');
  modalStyle.textContent = `
    #register-modal {
      position: fixed;
      inset: 0;
      z-index: 9000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    #register-modal[hidden] { display: none; }

    .modal-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(7, 7, 26, 0.8);
      backdrop-filter: blur(8px);
      cursor: pointer;
    }

    .modal-box {
      position: relative;
      width: 100%;
      max-width: 640px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 2.5rem;
      border-radius: 1.5rem;
      animation: modalIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      scrollbar-width: thin;
    }

    @keyframes modalIn {
      from { opacity: 0; transform: scale(0.88) translateY(30px); }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }

    .modal-close {
      position: absolute;
      top: 1rem; right: 1rem;
      background: var(--clr-surface);
      border: 1px solid var(--clr-border);
      color: var(--clr-text-muted);
      width: 36px; height: 36px;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
    }
    .modal-close:hover {
      background: var(--clr-surface-hov);
      color: var(--clr-text);
      transform: rotate(90deg);
    }

    .modal-header {
      margin-bottom: 2rem;
    }

    .modal-title {
      font-family: var(--font-display);
      font-size: clamp(1.75rem, 4vw, 2.25rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      margin: 0.5rem 0;
    }

    .modal-subtitle {
      font-size: 0.875rem;
      color: var(--clr-text-dim);
    }

    .modal-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    @media (max-width: 560px) {
      .form-row { grid-template-columns: 1fr; }
      .modal-box { padding: 1.5rem; }
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-group label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--clr-text-muted);
    }

    .form-group label span { color: var(--clr-indigo-light); }

    .form-group input,
    .form-group select {
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--clr-border);
      border-radius: 0.625rem;
      padding: 0.75rem 1rem;
      color: var(--clr-text);
      font-family: var(--font-sans);
      font-size: 0.9375rem;
      transition: border-color 0.2s, box-shadow 0.2s;
      outline: none;
      -webkit-appearance: none;
      width: 100%;
    }

    .form-group input::placeholder { color: var(--clr-text-dim); }
    .form-group select option { background: #0d0d2b; }

    .form-group input:focus,
    .form-group select:focus {
      border-color: var(--clr-indigo);
      box-shadow: 0 0 0 3px var(--clr-indigo-glow);
    }

    .form-group input.invalid,
    .form-group select.invalid {
      border-color: #f87171;
      box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.2);
    }

    .checkbox-label {
      display: flex !important;
      flex-direction: row !important;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
      font-size: 0.875rem !important;
      color: var(--clr-text-muted) !important;
    }

    .checkbox-label input[type=checkbox] {
      width: 18px; height: 18px;
      flex-shrink: 0;
      accent-color: var(--clr-indigo);
      cursor: pointer;
    }

    .checkbox-label a {
      color: var(--clr-indigo-light);
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    .modal-success {
      text-align: center;
      padding: 2rem 0;
    }
    .modal-success[hidden] { display: none; }

    .success-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .modal-success h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: #10b981;
    }

    .modal-success p {
      color: var(--clr-text-muted);
    }
  `;

  document.head.appendChild(modalStyle);
  document.body.appendChild(modal);

  // Wire up triggers
  const openModal = () => {
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-box').focus?.();
    // Reset form state
    const form = document.getElementById('register-form');
    const success = document.getElementById('modal-success');
    if (form) form.style.display = '';
    if (success) success.hidden = true;
  };

  const closeModal = () => {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  };

  // Register buttons
  document.querySelectorAll('#hero-register-btn, #nav-register-btn, #main-register-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Close on backdrop
  modal.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);
  modal.querySelector('.modal-close')?.addEventListener('click', closeModal);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeModal();
  });

  // Form submission
  const form = document.getElementById('register-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate
    const fields = form.querySelectorAll('[required]');
    let valid = true;

    fields.forEach((field) => {
      field.classList.remove('invalid');
      if (!field.value || (field.type === 'checkbox' && !field.checked)) {
        field.classList.add('invalid');
        valid = false;
      }
      if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        field.classList.add('invalid');
        valid = false;
      }
    });

    if (!valid) return;

    // Simulate submission
    const btn = document.getElementById('modal-submit-btn');
    if (btn) {
      btn.disabled = true;
      btn.querySelector('span').textContent = 'Submitting…';
    }

    setTimeout(() => {
      form.style.display = 'none';
      const success = document.getElementById('modal-success');
      if (success) success.hidden = false;
    }, 1200);
  });

  // Remove invalid state on input
  form?.querySelectorAll('input, select').forEach((field) => {
    field.addEventListener('input', () => field.classList.remove('invalid'));
    field.addEventListener('change', () => field.classList.remove('invalid'));
  });
})();

// ==========================================
// ACCESSIBILITY: Skip link
// ==========================================
(function addSkipLink() {
  const skip = document.createElement('a');
  skip.href = '#hero';
  skip.className = 'skip-link';
  skip.textContent = 'Skip to main content';
  document.body.prepend(skip);
})();

console.log(
  '%c⬡ HackNova 2026%c\nBuilt with ❤️ — hackathons.io',
  'color: #6366f1; font-size: 20px; font-weight: bold;',
  'color: #94a3b8; font-size: 12px;'
);
