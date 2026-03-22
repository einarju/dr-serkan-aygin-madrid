/* ============================================================
   DR. SERKAN AYGIN – MADRID  |  script.js
   ============================================================ */

'use strict';

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');

function handleScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // run once on load

/* ---- MOBILE MENU ---- */
const burger       = document.getElementById('burger');
const navPanel     = document.getElementById('navPanel');
const navOverlay   = document.getElementById('navOverlay');
const navPanelClose = document.getElementById('navPanelClose');
const panelLinks   = document.querySelectorAll('.panel-link');

function openMenu() {
  navPanel.classList.add('open');
  navOverlay.classList.add('active');
  burger.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navPanel.classList.remove('open');
  navOverlay.classList.remove('active');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

burger.addEventListener('click', () => {
  if (navPanel.classList.contains('open')) {
    closeMenu();
  } else {
    openMenu();
  }
});

navOverlay.addEventListener('click', closeMenu);
navPanelClose.addEventListener('click', closeMenu);

// Close menu when any panel link is clicked
panelLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Close menu on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navPanel.classList.contains('open')) {
    closeMenu();
  }
});

/* ---- SMOOTH SCROLL for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });
});

/* ---- INTERSECTION OBSERVER – fade-in animations ---- */
const fadeEls = document.querySelectorAll(
  '.tecnica-card, .step, .resultado-card, .testimonio-card, .info-block, .doctor-grid, .section-header'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

fadeEls.forEach(el => observer.observe(el));

/* ---- CONTACT FORM ---- */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre   = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email    = document.getElementById('email').value.trim();

    if (!nombre || !telefono || !email) {
      showFormMessage('Por favor completa todos los campos obligatorios.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showFormMessage('Por favor introduce un email válido.', 'error');
      return;
    }

    // Simulate submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    setTimeout(() => {
      showFormMessage('¡Gracias! Nos pondremos en contacto contigo en menos de 24 horas.', 'success');
      contactForm.reset();
      submitBtn.textContent = 'Solicitar Consulta Gratuita';
      submitBtn.disabled = false;
    }, 1200);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(message, type) {
  // Remove existing message
  const existing = document.querySelector('.form-message');
  if (existing) existing.remove();

  const msg = document.createElement('div');
  msg.className = 'form-message';
  msg.textContent = message;
  msg.style.cssText = `
    padding: 14px 20px;
    border-radius: 4px;
    font-family: 'Montserrat', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    margin-top: 12px;
    text-align: center;
    background: ${type === 'success' ? 'rgba(201,168,76,0.12)' : 'rgba(220,38,38,0.1)'};
    color: ${type === 'success' ? '#C9A84C' : '#dc2626'};
    border: 1px solid ${type === 'success' ? 'rgba(201,168,76,0.3)' : 'rgba(220,38,38,0.25)'};
  `;

  contactForm.appendChild(msg);

  setTimeout(() => {
    msg.remove();
  }, 6000);
}

/* ---- COUNTER ANIMATION for hero stats ---- */
function animateCounter(el, target, suffix, duration) {
  const start = performance.now();
  const startVal = 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(startVal + (target - startVal) * eased);
    el.textContent = (suffix === '+' ? '+' : '') + current.toLocaleString('es-ES') + (suffix !== '+' ? suffix : '');
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

// Observe hero stats
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const statsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const statNums = document.querySelectorAll('.stat-num');
      // +15.000 patients
      if (statNums[0]) animateCounter(statNums[0], 15000, '+', 2000);
      // +20 years
      if (statNums[1]) {
        let count = 0;
        const duration = 1500;
        const start = performance.now();
        function update(time) {
          const progress = Math.min((time - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          count = Math.round(20 * eased);
          statNums[1].textContent = '+' + count;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
      }
      // 50+ countries
      if (statNums[2]) {
        let count = 0;
        const duration = 1200;
        const start = performance.now();
        function update(time) {
          const progress = Math.min((time - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          count = Math.round(50 * eased);
          statNums[2].textContent = count + '+';
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
      }
      statsObserver.unobserve(heroStats);
    }
  }, { threshold: 0.5 });

  statsObserver.observe(heroStats);
}

/* ---- ACTIVE NAV LINK on scroll ---- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
  const scrollY = window.scrollY;
  const navH = navbar.offsetHeight;

  sections.forEach(section => {
    const top = section.offsetTop - navH - 60;
    const bottom = top + section.offsetHeight;

    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + section.id) {
          link.style.color = '#C9A84C';
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink, { passive: true });
