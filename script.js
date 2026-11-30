(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Mobile navigation
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuToggle.innerHTML = isOpen ? '<svg><use href="#i-close"></use></svg>' : '<svg><use href="#i-menu"></use></svg>';
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) menuToggle.innerHTML = '<svg><use href="#i-menu"></use></svg>';
  }));

  // Click-to-open dropdown navigation
  $$('.dropdown-trigger').forEach(trigger => {
    trigger.addEventListener('click', event => {
      event.stopPropagation();
      const parent = trigger.closest('.nav-dropdown');
      const shouldOpen = !parent.classList.contains('open');
      $$('.nav-dropdown').forEach(dropdown => {
        dropdown.classList.remove('open');
        $('.dropdown-trigger', dropdown)?.setAttribute('aria-expanded', 'false');
      });
      if (shouldOpen) {
        parent.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.nav-dropdown')) {
      $$('.nav-dropdown').forEach(dropdown => {
        dropdown.classList.remove('open');
        $('.dropdown-trigger', dropdown)?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Light / dark appearance toggle
  $('#themeToggle')?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const enabled = document.body.classList.contains('dark-mode');
    $('#themeToggle').setAttribute('aria-label', enabled ? 'Switch to light mode' : 'Switch to dark mode');
    const knob = $('.toggle-knob', $('#themeToggle'));
    if (knob) knob.innerHTML = enabled ? '<svg><use href="#i-moon"></use></svg>' : '<svg><use href="#i-sun"></use></svg>';
  });

  // Monthly / annual pricing
  const billingNote = $('#billingNote');
  $$('.billing-option').forEach(option => {
    option.addEventListener('click', () => {
      const billing = option.dataset.billing;
      $$('.billing-option').forEach(item => item.classList.toggle('active', item === option));
      $$('[data-monthly][data-annually]').forEach(price => {
        const amount = billing === 'annually' ? price.dataset.annually : price.dataset.monthly;
        price.textContent = `UGX ${amount}`;
      });
      if (billingNote) billingNote.textContent = billing === 'annually'
        ? 'Annual billing selected. Prices show the discounted monthly equivalent.'
        : 'Prices shown in UGX, billed monthly.';
    });
  });

  // Dialog templates
  const dialog = $('#siteDialog');
  const dialogContent = $('#dialogContent');
  const dialogTemplates = {
    signup: (plan = 'Professional') => `
      <p class="dialog-kicker">Start with VetProCare</p>
      <h2 id="dialogTitle">Let's grow your practice.</h2>
      <p class="dialog-lead">Tell us a little about your clinic. Our team will help you choose the right setup and arrange your free trial.</p>
      <form class="dialog-form" data-form-kind="signup">
        <label>Full name<input name="name" autocomplete="name" placeholder="Your full name" required /></label>
        <label>Work email<input type="email" name="email" autocomplete="email" placeholder="you@clinic.com" required /></label>
        <label>Clinic or practice name<input name="clinic" placeholder="Your veterinary practice" required /></label>
        <label>Phone number<input type="tel" name="phone" autocomplete="tel" placeholder="+256 7XX XXX XXX" required /></label>
        <label>Interested plan<select name="plan"><option ${plan === 'Starter' ? 'selected' : ''}>Starter</option><option ${plan === 'Professional' ? 'selected' : ''}>Professional</option><option ${plan === 'Enterprise' ? 'selected' : ''}>Enterprise</option></select></label>
        <button class="button button-green" type="submit">Request My Free Trial <svg><use href="#i-arrow"></use></svg></button>
        <p class="form-message" aria-live="polite"></p>
      </form>`,
    login: () => `
      <p class="dialog-kicker">Welcome back</p>
      <h2 id="dialogTitle">Log in to VetProCare</h2>
      <p class="dialog-lead">Access your clinic workspace, appointments, records and reports.</p>
      <form class="dialog-form" data-form-kind="login">
        <label>Email address<input type="email" name="email" autocomplete="username" placeholder="you@clinic.com" required /></label>
        <label>Password<input type="password" name="password" autocomplete="current-password" placeholder="Enter your password" required /></label>
        <button class="button button-green" type="submit">Log In <svg><use href="#i-arrow"></use></svg></button>
        <p class="form-message" aria-live="polite">Demo interface: connect your authentication service to enable account access.</p>
      </form>`,
    demo: () => `
      <p class="dialog-kicker">Platform preview</p>
      <h2 id="dialogTitle">See your practice in one place.</h2>
      <p class="dialog-lead">Explore the kind of overview VetProCare brings together for a modern veterinary practice.</p>
      <div class="demo-window"><img src="assets/dashboard-laptop.jpg" alt="VetProCare dashboard preview" /><div class="demo-window-caption"><span></span> Practice overview · Patients · Appointments · Inventory · Reports</div></div>
      <div class="demo-benefits"><span>Patient records</span><span>Smart appointments</span><span>Stock & expiry tracking</span><span>Sales and reporting</span></div>
      <button class="button button-green" data-open-dialog="signup">Start Your Free Trial <svg><use href="#i-arrow"></use></svg></button>`
  };

  function openDialog(type, plan) {
    if (!dialog || !dialogContent) return;
    const template = dialogTemplates[type] || dialogTemplates.signup;
    dialogContent.innerHTML = type === 'signup' ? template(plan || 'Professional') : template();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-open-dialog]');
    if (trigger) {
      event.preventDefault();
      openDialog(trigger.dataset.openDialog, trigger.dataset.plan);
    }
    if (event.target.closest('.dialog-close')) dialog?.close();
  });
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dialog?.open) dialog.close();
  });

  // Front-end form feedback. Connect these forms to your backend/API for live submissions.
  document.addEventListener('submit', event => {
    const form = event.target.closest('.dialog-form');
    if (!form) return;
    event.preventDefault();
    const message = $('.form-message', form);
    if (form.dataset.formKind === 'login') {
      if (message) message.textContent = 'This is a front-end preview. Connect your authentication endpoint to enable login.';
      return;
    }
    if (message) message.textContent = 'Thank you! Your request is ready for your VetProCare team. Connect this form to your email or CRM endpoint to receive submissions.';
    form.querySelector('button[type="submit"]')?.setAttribute('disabled', 'disabled');
    showToast('Your free-trial request has been captured in this demo.');
  });

  // Toast helper
  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3300);
  }
})();
