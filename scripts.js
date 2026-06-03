// SECTION: Helpers
const select = (selector, scope = document) => scope.querySelector(selector);
const selectAll = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// SECTION: Smooth scroll for anchor links and service CTAs
const enableSmoothScroll = () => {
  const links = selectAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = select(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const serviceButtons = selectAll('[data-scroll-target]');
  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const targetId = btn.getAttribute('data-scroll-target');
      if (!targetId) return;
      const target = select(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
};

// SECTION: FAQ accordion
const initFaqAccordion = () => {
  const items = selectAll('.faq-item');

  items.forEach((item) => {
    const button = select('.faq-question', item);
    const answer = select('.faq-answer', item);
    const icon = select('.faq-icon', item);

    if (!button || !answer) return;

    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';

      // Close all other items
      items.forEach((other) => {
        if (other !== item) {
          const otherBtn = select('.faq-question', other);
          const otherAnswer = select('.faq-answer', other);
          const otherIcon = select('.faq-icon', other);
          if (otherBtn && otherAnswer) {
            otherBtn.setAttribute('aria-expanded', 'false');
          }
          if (otherAnswer) {
            otherAnswer.hidden = true;
          }
          if (otherIcon) {
            otherIcon.textContent = '+';
          }
        }
      });

      // Toggle current item
      button.setAttribute('aria-expanded', String(!isOpen));
      answer.hidden = isOpen;
      if (icon) {
        icon.textContent = isOpen ? '+' : '−';
      }
    });
  });
};

// SECTION: Booking form handling (stub)
const initBookingForm = () => {
  const form = select('.hero-booking');
  if (!form) return;

  const messageEl = select('.form-message', form);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();

    if (!name || !email) {
      if (messageEl) {
        messageEl.textContent = 'Please add your name and email so we can hold your spot.';
        messageEl.classList.remove('form-message--success');
        messageEl.classList.add('form-message--error');
      }
      return;
    }

    // This is where you would normally send data to a server.
    // For this demo, we just show a friendly confirmation.
    if (messageEl) {
      messageEl.textContent = `Thank you, ${name}. Your request has been received — we\'ll email ${email} to confirm within one business day.`;
      messageEl.classList.remove('form-message--error');
      messageEl.classList.add('form-message--success');
    }

    form.reset();
  });
};

// SECTION: Mobile navigation toggle
const initNavToggle = () => {
  const toggle = select('.nav-toggle');
  const navLinks = select('.nav-links');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    navLinks.classList.toggle('nav-links--open', !isOpen);
  });

  // Close nav when a link is clicked (on small screens)
  selectAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('nav-links--open');
    });
  });
};

// SECTION: Footer year
const setCurrentYear = () => {
  const yearEl = select('#year');
  if (!yearEl) return;
  yearEl.textContent = String(new Date().getFullYear());
};

// SECTION: Init
window.addEventListener('DOMContentLoaded', () => {
  enableSmoothScroll();
  initFaqAccordion();
  initBookingForm();
  initNavToggle();
  setCurrentYear();
});
