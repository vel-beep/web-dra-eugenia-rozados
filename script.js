/**
 * script.js — Dra. [NOMBRE] Medicina Estética
 * Funcionalidades: navbar scroll, menú móvil, fade-in animations, scroll suave, año footer.
 */

'use strict';

/* ============================================================
   1. NAVBAR — Vuelve sólida al hacer scroll
   ============================================================ */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
// Verificar estado inicial por si la página carga con scroll
handleNavbarScroll();


/* ============================================================
   2. MENÚ HAMBURGUESA — Móvil
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  // Prevenir scroll del body cuando el menú está abierto
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', toggleMenu);

// Cerrar al hacer click en un link
mobileLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Cerrar al hacer click fuera del menú
document.addEventListener('click', (e) => {
  if (
    mobileMenu.classList.contains('open') &&
    !mobileMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    closeMenu();
  }
});

// Cerrar al presionar Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    closeMenu();
    hamburger.focus();
  }
});


/* ============================================================
   3. ANIMACIONES FADE-IN — Intersection Observer
   ============================================================ */
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Pequeño delay escalonado para grids (hijos del mismo padre)
        const siblings = [...(entry.target.parentElement?.querySelectorAll('.fade-in') || [])];
        const index = siblings.indexOf(entry.target);
        const delay = index > 0 ? Math.min(index * 80, 300) : 0;

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        fadeObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -48px 0px',
  }
);

fadeElements.forEach((el) => fadeObserver.observe(el));


/* ============================================================
   4. SCROLL SUAVE — Links internos del navbar
   (Complementa el CSS scroll-behavior: smooth con control extra)
   ============================================================ */
const navAnchors = document.querySelectorAll('a[href^="#"]');

navAnchors.forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const navHeight = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
      10
    ) || 80;

    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ============================================================
   5. ACTIVE LINK — Resalta el link del navbar según sección visible
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  {
    rootMargin: '-40% 0px -55% 0px',
  }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ============================================================
   6. AÑO DINÁMICO — Footer copyright
   ============================================================ */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


/* ============================================================
   7. FAQ ACCORDION
   ============================================================ */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const btn = item.querySelector('.faq-question');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Cerrar todos
    faqItems.forEach((i) => i.classList.remove('open'));
    // Abrir el clickeado si estaba cerrado
    if (!isOpen) item.classList.add('open');
  });
});

/* ============================================================
   8. NAV DROPDOWN — clic en móvil / teclado
   ============================================================ */
const dropdownTriggers = document.querySelectorAll('.nav-dropdown-trigger');

dropdownTriggers.forEach((trigger) => {
  const parent = trigger.closest('.nav-item-dropdown');

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = parent.classList.contains('open');
    // Cerrar todos los dropdowns
    document.querySelectorAll('.nav-item-dropdown').forEach((d) => d.classList.remove('open'));
    if (!isOpen) {
      parent.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    } else {
      trigger.setAttribute('aria-expanded', 'false');
    }
  });
});

// Cerrar dropdown al clicar fuera
document.addEventListener('click', () => {
  document.querySelectorAll('.nav-item-dropdown').forEach((d) => {
    d.classList.remove('open');
    const t = d.querySelector('.nav-dropdown-trigger');
    if (t) t.setAttribute('aria-expanded', 'false');
  });
});

/* ============================================================
   9. HOVER EN TARJETAS — Efecto sutil de profundidad con mouse
   (Opcional: tilt suave en desktop)
   ============================================================ */
const cards = document.querySelectorAll('.card');

function handleCardMouseMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -4;
  const rotateY = ((x - centerX) / centerX) * 4;

  card.style.transform = `translateY(-6px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

function handleCardMouseLeave(card) {
  card.style.transform = '';
}

// Solo en dispositivos sin touch (desktop)
if (!window.matchMedia('(hover: none)').matches) {
  cards.forEach((card) => {
    card.addEventListener('mousemove', handleCardMouseMove);
    card.addEventListener('mouseleave', () => handleCardMouseLeave(card));
  });
}


/* ============================================================
   8. BOTÓN WHATSAPP — Aparece con animación al cargar
   ============================================================ */
const whatsappFab = document.querySelector('.whatsapp-fab');

if (whatsappFab) {
  // Mostrar con delay para no competir con el hero
  setTimeout(() => {
    whatsappFab.style.opacity = '1';
    whatsappFab.style.transform = 'scale(1)';
  }, 1500);

  // Estado inicial
  whatsappFab.style.opacity = '0';
  whatsappFab.style.transform = 'scale(0.5)';
  whatsappFab.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease';
}
