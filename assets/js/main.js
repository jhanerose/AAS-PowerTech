(() => {
  const navToggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');

  function setNav(open) {
    navList.classList.toggle('nav__list--open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    return open;
  }

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const willOpen = !navList.classList.contains('nav__list--open');
      setNav(willOpen);
      if (willOpen) {
        const firstLink = navList.querySelector('.nav__link');
        if (firstLink) firstLink.focus();
      }
    });

    navList.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          setNav(false);
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (navList.classList.contains('nav__list--open') && !navToggle.contains(e.target) && !navList.contains(e.target)) {
        setNav(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navList.classList.contains('nav__list--open')) {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  document.querySelectorAll('.nav__link').forEach(link => {
    if (link.href && link.href === window.location.href) {
      link.setAttribute('aria-current', 'page');
    }
  });

  const contactForm = document.querySelector('.js-contact-form');
  if (contactForm) {
    const status = contactForm.querySelector('.form__status');
    if (status) {
      status.id = status.id || 'form-status';
      contactForm.querySelectorAll('input, textarea').forEach(input => {
        input.setAttribute('aria-describedby', status.id);
      });
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;

      contactForm.querySelectorAll('input, textarea').forEach(input => {
        if (input.required && !input.value.trim()) {
          input.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = input;
        } else if (input.type === 'email' && input.value && !input.checkValidity()) {
          input.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = input;
        } else {
          input.setAttribute('aria-invalid', 'false');
        }
      });

      if (firstInvalid) {
        if (status) {
          status.className = 'form__status form__status--error';
          status.textContent = 'Please fill in all required fields correctly.';
          status.focus();
        }
        firstInvalid.focus();
        return;
      }

      if (status) {
        status.className = 'form__status form__status--success';
        status.textContent = 'Thanks for reaching out! This is a static demo, so no message was sent.';
        status.focus();
      }
      contactForm.reset();
      contactForm.querySelectorAll('input, textarea').forEach(input => input.setAttribute('aria-invalid', 'false'));
    });
  }
})();
