/* =================================================================
   THE ATTRACTION STRATEGIST — INTERACTION LAYER
   Vanilla JS. No dependencies.
   ================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------
     1. PRELOADER
     --------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('is-hidden'), 400);
  });
  // Fallback in case 'load' already fired or is slow to trigger
  setTimeout(() => preloader && preloader.classList.add('is-hidden'), 2500);

  /* ---------------------------------------------------------------
     2. HEADER — SOLIDIFY ON SCROLL
     --------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const scrollThreshold = 40;

  const handleHeaderState = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  handleHeaderState();
  window.addEventListener('scroll', handleHeaderState, { passive: true });

  /* ---------------------------------------------------------------
     3. MOBILE NAVIGATION TOGGLE
     --------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a nav link is tapped
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------------------------------------------------------------
     4. SCROLL-TRIGGERED REVEAL ANIMATIONS
     --------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            // Slight stagger for elements revealing together
            const delay = (index % 4) * 90;
            setTimeout(() => entry.target.classList.add('is-visible'), delay);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: reveal everything immediately
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------------
     5. ACCORDION (FAQ)
     --------------------------------------------------------------- */
  const accordionTriggers = document.querySelectorAll('.accordion__trigger');

  accordionTriggers.forEach((trigger) => {
    const panel = trigger.nextElementSibling;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other panels for a clean, singular focus
      accordionTriggers.forEach((otherTrigger) => {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherTrigger.nextElementSibling.style.maxHeight = null;
        }
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.style.maxHeight = isExpanded ? null : panel.scrollHeight + 'px';
    });
  });

  /* ---------------------------------------------------------------
     6. TESTIMONIAL ROTATOR
     --------------------------------------------------------------- */
  const testimonials = document.querySelectorAll('.testimonial-rotator__item');
  const dots = document.querySelectorAll('.testimonial-rotator__dot');
  let activeIndex = 0;
  let rotatorTimer;

  const showTestimonial = (index) => {
    testimonials.forEach((item, i) => item.classList.toggle('is-active', i === index));
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-selected', String(i === index));
    });
    activeIndex = index;
  };

  const startRotator = () => {
    clearInterval(rotatorTimer);
    rotatorTimer = setInterval(() => {
      showTestimonial((activeIndex + 1) % testimonials.length);
    }, 6500);
  };

  if (testimonials.length) {
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showTestimonial(i);
        startRotator();
      });
    });
    startRotator();
  }

  /* ---------------------------------------------------------------
     7. SMOOTH ANCHOR SCROLL (with fixed-header offset)
     --------------------------------------------------------------- */
  const headerOffset = 90;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length < 2) return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    });
  });

  /* ---------------------------------------------------------------
     8. FOOTER — CURRENT YEAR
     --------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
