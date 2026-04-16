/* ============================================================
   DHANA SINGH M PORTFOLIO — script.js
   Custom cursor · Navbar · Typing · Scroll reveal
   Skill bars · Card tilt · Contact form · Back-to-top
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────────
   1. CUSTOM CURSOR
   ────────────────────────────────────────────── */
(function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  // Ring follows with smooth lag
  (function trackRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(trackRing);
  })();

  // Expand on interactive elements
  document.querySelectorAll('a, button, .skill-card, .project-card, .badge').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('expand'));
    el.addEventListener('mouseleave', () => ring.classList.remove('expand'));
  });
})();


/* ──────────────────────────────────────────────
   2. NAVBAR — glass on scroll · hamburger · active links
   ────────────────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const btt = document.getElementById('back-to-top');

  // Scroll effects
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
    if (btt) btt.classList.toggle('visible', window.scrollY > 420);
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  links.forEach(l => l.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  // Active section highlighting via IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-42% 0px -52% 0px' });
  sections.forEach(s => obs.observe(s));
})();


/* ──────────────────────────────────────────────
   3. TYPING ANIMATION
   ────────────────────────────────────────────── */
(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'Software Developer',
    'AI Enthusiast',
    'Python Programmer',
    'Problem Solver',
    'Future Engineer',
  ];

  let pi = 0, ci = 0, deleting = false;
  const TS = 85, DS = 42, PE = 1800, PS = 420;

  function tick() {
    const cur = phrases[pi];
    el.textContent = deleting ? cur.slice(0, ci - 1) : cur.slice(0, ci + 1);
    ci = deleting ? ci - 1 : ci + 1;

    let delay = deleting ? DS : TS;
    if (!deleting && ci === cur.length) { deleting = true; delay = PE; }
    else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = PS; }

    setTimeout(tick, delay);
  }
  setTimeout(tick, 900);
})();


/* ──────────────────────────────────────────────
   4. SCROLL REVEAL (staggered siblings)
   ────────────────────────────────────────────── */
(function initReveal() {
  const items = document.querySelectorAll('.reveal, .reveal-right');
  if (!items.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Stagger within the same parent container
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal, .reveal-right')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 85);

      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  items.forEach(i => obs.observe(i));
})();


/* ──────────────────────────────────────────────
   5. SKILL BARS — animate width on scroll into view
   ────────────────────────────────────────────── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.sc-bar');
  if (!bars.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.width = e.target.dataset.width + '%';
        }, 200);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(b => obs.observe(b));
})();


/* ──────────────────────────────────────────────
   6. PROJECT CARD — subtle 3D tilt on hover
   ────────────────────────────────────────────── */
(function initTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
      card.style.transform = `perspective(650px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-7px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();


/* ──────────────────────────────────────────────
   7. CONTACT FORM — validation + EmailJS send
   ────────────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('submit-btn');
  const btnText = document.getElementById('btn-text');
  const success = document.getElementById('form-success');
  if (!form) return;

  // ── Helpers ──────────────────────────────────

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function shakeButton() {
    btn.style.animation = 'shake 0.4s ease';
    btn.addEventListener('animationend', () => { btn.style.animation = ''; }, { once: true });
  }

  function resetButton() {
    btn.disabled = false;
    btnText.innerHTML = '<i class="fas fa-paper-plane"></i>&nbsp; Send Message';
  }

  // Inject shake keyframes once
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%     { transform: translateX(-6px); }
      40%     { transform: translateX(6px); }
      60%     { transform: translateX(-4px); }
      80%     { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);

  // ── Submit handler ────────────────────────────

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validate inputs
    if (!name || !email || !message) {
      shakeButton();
      return;
    }
    if (!validateEmail(email)) {
      shakeButton();
      document.getElementById('email').focus();
      return;
    }

    // Show sending state
    btn.disabled = true;
    btnText.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp; Sending...';

    // ── If EmailJS is available, use it; otherwise simulate ──
    if (typeof emailjs !== 'undefined') {
      emailjs.sendForm('service_g1r4q11', 'template_hk7a6hb', form)
        .then(() => {
          btnText.innerHTML = '<i class="fas fa-check"></i>&nbsp; Sent!';
          success.classList.add('show');
          form.reset();
          setTimeout(() => { resetButton(); success.classList.remove('show'); }, 3200);
        })
        .catch(err => {
          alert('❌ Failed to send: ' + JSON.stringify(err));
          resetButton();
        });
    } else {
      // Fallback simulation (remove when EmailJS is set up)
      setTimeout(() => {
        btnText.innerHTML = '<i class="fas fa-check"></i>&nbsp; Sent!';
        success.classList.add('show');
        form.reset();
        setTimeout(() => { resetButton(); success.classList.remove('show'); }, 3200);
      }, 1500);
    }
  });
})();


/* ──────────────────────────────────────────────
   8. BACK TO TOP
   ────────────────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (btn) btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();


/* ──────────────────────────────────────────────
   9. SMOOTH ANCHOR SCROLLING (fallback guard)
   ────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
// ✅ EMAILJS INIT (VERY IMPORTANT)
(function () {
  emailjs.init("FZE5rxySZXNfM3szc");
})();