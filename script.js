'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initHeaderScroll();
  initMobileNav();
  initScrollReveal();
  initContactForm();
});

/**
 * Updates footer copyright year dynamically.
 */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * Adds elevated shadow to sticky header on scroll.
 */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const toggleShadow = () => {
    header.classList.toggle('scrolled', window.scrollY > 16);
  };

  toggleShadow();
  window.addEventListener('scroll', toggleShadow, { passive: true });
}

/**
 * Handles responsive navigation drawer and ARIA state.
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Abrir menú de navegación');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/**
 * Progressive reveal animation using IntersectionObserver.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Validates form fields and opens Gmail Web Compose in a new tab.
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = form.nombre.value.trim();
    const telefono = form.telefono.value.trim();
    const nivel = form.nivel.value;
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !telefono || !mensaje) {
      feedback.textContent = 'Por favor, completá los campos obligatorios marcados con *.';
      feedback.className = 'form-feedback error';
      return;
    }

    const to = encodeURIComponent('crecerjuntos@elsitio.net');
    const subject = encodeURIComponent(`Consulta Web - ${nivel} (${nombre})`);
    const body = encodeURIComponent(
      `Nombre y apellido: ${nombre}\n` +
      `Teléfono / WhatsApp: ${telefono}\n` +
      `Área de interés: ${nivel}\n\n` +
      `Consulta:\n${mensaje}`
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;

    feedback.textContent = 'Abriendo Gmail en una nueva pestaña con tu consulta lista...';
    feedback.className = 'form-feedback success';

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    form.reset();
  });
}