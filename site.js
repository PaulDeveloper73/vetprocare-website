(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const LIVE_APP_URL = 'https://pauldeveloper73.github.io/vet-app/';

  // Mark the current top-level page in the shared navigation.
  const page = document.body.dataset.page || 'home';
  const navKey = ({ home: 'home', pricing: 'pricing', about: 'about', contact: 'contact' })[page];
  if (navKey) $(`[data-nav="${navKey}"]`)?.classList.add('active');
  const navGroup = ({ features: 'features', solutions: 'solutions', resources: 'resources', faq: 'resources', help: 'resources', demo: 'resources' })[page];
  if (navGroup) $(`[data-nav-group="${navGroup}"]`)?.classList.add('active');

  // Mobile menu.
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  const closeMenu = () => {
    mainNav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) {
      menuToggle.setAttribute('aria-label', 'Open navigation');
      menuToggle.innerHTML = '<svg><use href="#i-menu"></use></svg>';
    }
  };
  menuToggle?.addEventListener('click', () => {
    const opened = mainNav?.classList.toggle('open') || false;
    menuToggle.setAttribute('aria-expanded', String(opened));
    menuToggle.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
    menuToggle.innerHTML = opened ? '<svg><use href="#i-close"></use></svg>' : '<svg><use href="#i-menu"></use></svg>';
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', closeMenu));

  // Dropdowns work with mouse, touch and keyboard activation.
  $$('.dropdown-trigger').forEach(trigger => {
    trigger.addEventListener('click', event => {
      event.stopPropagation();
      const wrapper = trigger.closest('.nav-dropdown');
      const willOpen = !wrapper.classList.contains('open');
      $$('.nav-dropdown').forEach(item => {
        item.classList.remove('open');
        $('.dropdown-trigger', item)?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        wrapper.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.nav-dropdown')) {
      $$('.nav-dropdown').forEach(item => {
        item.classList.remove('open');
        $('.dropdown-trigger', item)?.setAttribute('aria-expanded', 'false');
      });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      $$('.nav-dropdown').forEach(item => {
        item.classList.remove('open');
        $('.dropdown-trigger', item)?.setAttribute('aria-expanded', 'false');
      });
      closeMenu();
    }
  });

  // Theme preference is shared across all pages.
  const themeButton = $('#themeToggle');
  let prefersDark = false;
  try { prefersDark = localStorage.getItem('vetprocare-theme') === 'dark'; } catch (_) {}
  if (prefersDark) document.body.classList.add('dark-mode');
  const syncThemeButton = () => {
    const dark = document.body.classList.contains('dark-mode');
    themeButton?.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    const knob = $('.toggle-knob', themeButton || document);
    if (knob) knob.innerHTML = dark ? '<svg><use href="#i-moon"></use></svg>' : '<svg><use href="#i-sun"></use></svg>';
  };
  syncThemeButton();
  themeButton?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    try { localStorage.setItem('vetprocare-theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light'); } catch (_) {}
    syncThemeButton();
  });

  // Monthly / annual equivalent pricing on both the home page and pricing page.
  const billingNote = $('#billingNote');
  $$('.billing-option').forEach(option => {
    option.addEventListener('click', () => {
      const mode = option.dataset.billing;
      $$('.billing-option').forEach(item => {
        const isActive = item === option;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });
      $$('[data-monthly][data-annually]').forEach(price => {
        price.textContent = `UGX ${mode === 'annually' ? price.dataset.annually : price.dataset.monthly}`;
      });
      $$('.price-context').forEach(context => {
        context.textContent = mode === 'annually' ? 'Monthly equivalent · billed annually' : 'Billed monthly';
      });
      if (billingNote) billingNote.textContent = mode === 'annually'
        ? 'Annual prices show an equivalent monthly rate after the displayed 20% saving. Confirm final billing terms with VetProCare.'
        : 'Prices shown in UGX, billed monthly. Confirm the final package and implementation scope with the VetProCare team.';
    });
  });

  // Carry a selected plan from pricing into the registration gateway.
  if (page === 'register') {
    const params = new URLSearchParams(window.location.search);
    const requestedPlan = params.get('plan');
    const allowedPlans = ['Starter', 'Professional', 'Enterprise'];
    const selected = allowedPlans.includes(requestedPlan) ? requestedPlan : 'Professional';
    const planName = $('#selectedPlanName');
    if (planName) planName.textContent = selected;
  }

  // Contact form opens the visitor's email application; no data is stored by this static site.
  const contactForm = $('#contactForm');
  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const subject = `VetProCare enquiry - ${data.get('practice')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Work email: ${data.get('email')}`,
      `Practice: ${data.get('practice')}`,
      `Practice type: ${data.get('practiceType')}`,
      `Interested in: ${data.get('interest')}`,
      '',
      'Message:',
      data.get('message')
    ].join('\n');
    const feedback = $('#contactFeedback');
    if (feedback) feedback.textContent = 'Opening your email application with the enquiry prepared. Please review and send the message there.';
    window.location.href = `mailto:support@vetprocare.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // Current year in footer.
  $$('[data-year]').forEach(node => node.textContent = String(new Date().getFullYear()));

  // Ensure the live demo link used by account pages remains the configured destination.
  $$('[data-live-app]').forEach(link => {
    link.href = LIVE_APP_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
})();
