/* ============================================================
   YASH FUNDE — PORTFOLIO JAVASCRIPT
   Features:
     1. Particle background (canvas)
     2. Scroll progress bar
     3. Navbar: scroll class + active link highlighting
     4. Mobile nav toggle
     5. Typing animation (hero)
     6. Intersection Observer — fade-up animations
     7. Scroll-to-top button
     8. Contact form (simulated submit)
   ============================================================ */

/* ============================================================
   1. PARTICLE BACKGROUND
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles;
  const PARTICLE_COUNT = 35;

  // Resize handler
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  // Create a single particle
  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.8 + 0.4,        // radius 0.4–2.2
      dx: (Math.random() - 0.5) * 0.35,    // drift speed
      dy: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.5 + 0.1,  // 0.1–0.6
    };
  }

  function initParticlesArr() {
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      // Move
      p.x += p.dx;
      p.y += p.dy;

      // Wrap around edges
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;

      // Draw
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79, 142, 247, ${p.opacity})`;
      ctx.fill();
    });

    // Draw faint connection lines (within 120px)
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(79, 142, 247, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); });
  resize();
  initParticlesArr();
  draw();
})();


/* ============================================================
   2. SCROLL PROGRESS BAR
   ============================================================ */
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const scrollTop    = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = progress + '%';
}


/* ============================================================
   3. NAVBAR — scroll class + active link
   ============================================================ */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  const scrollY = window.scrollY;

  // Scroll class for background change
  if (navbar) {
    navbar.classList.toggle('scrolled', scrollY > 40);
  }

  // Active link tracking
  let currentSection = '';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 100) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}


/* ============================================================
   4. MOBILE NAV TOGGLE
   ============================================================ */
const navToggle  = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

if (navToggle && navLinksEl) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    navToggle.innerHTML = isOpen
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  // Close on link click (mobile)
  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      navToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}


/* ============================================================
   5. TYPING ANIMATION
   ============================================================ */
(function initTyping() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const words = ['Java Developer', 'Web Developer', 'Problem Solver', 'Tech Enthusiast'];
  let wordIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const word = words[wordIdx];

    if (!deleting) {
      el.textContent = word.slice(0, ++charIdx);
      if (charIdx === word.length) {
        // Pause at full word, then start deleting
        setTimeout(() => { deleting = true; tick(); }, 1600);
        return;
      }
    } else {
      el.textContent = word.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        wordIdx  = (wordIdx + 1) % words.length;
      }
    }

    setTimeout(tick, deleting ? 55 : 95);
  }

  setTimeout(tick, 800);
})();


/* ============================================================
   6. INTERSECTION OBSERVER — FADE-UP ANIMATIONS
   ============================================================ */
(function initFadeUp() {
  const fadeEls = document.querySelectorAll('.fade-up');
  if (!fadeEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  fadeEls.forEach(el => observer.observe(el));
})();


/* ============================================================
   7. SCROLL-TO-TOP BUTTON
   ============================================================ */
const scrollTopBtn = document.getElementById('scrollTop');

function updateScrollTop() {
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================================
   8. CONTACT FORM (simulated submit)
   ============================================================ */
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = contactForm.name.value.trim();
    const email   = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in all fields.';
      formStatus.className = 'form-status error';
      return;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status error';
      return;
    }

    // Simulate async submit
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending…';
    formStatus.textContent = '';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      formStatus.textContent = 'Thanks, ' + name + '! Your message has been sent.';
      formStatus.className = 'form-status success';
      contactForm.reset();

      // Clear success message after 5s
      setTimeout(() => { formStatus.textContent = ''; }, 5000);
    }, 1400);
  });
}


/* ============================================================
   MASTER SCROLL LISTENER (debounced via rAF)
   ============================================================ */
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateScrollProgress();
      updateNavbar();
      updateScrollTop();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// Run once on load
updateNavbar();
updateScrollTop();
updateScrollProgress();