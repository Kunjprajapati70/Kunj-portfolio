/**
 * contact.js - Contact Form Validation & Submission
 *
 * Fixed:
 *  - All DOM queries moved inside DOMContentLoaded (submitBtn was null at IIFE init)
 *  - aria-invalid set on fields to communicate errors to screen readers
 *  - Success/failure feedback manages focus for keyboard/SR users
 */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const form       = document.getElementById('contactForm');
    const submitBtn  = document.getElementById('submitBtn');
    const successMsg = document.getElementById('formSuccess');

    if (!form || !submitBtn) return;

    /* ---- Validators ---- */
    const validators = {
      name(val) {
        if (!val.trim()) return 'Full name is required.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      },
      email(val) {
        if (!val.trim()) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())) {
          return 'Please enter a valid email address.';
        }
        return '';
      },
      subject(val) {
        if (!val.trim()) return 'Subject is required.';
        if (val.trim().length < 4) return 'Subject must be at least 4 characters.';
        return '';
      },
      message(val) {
        if (!val.trim()) return 'Message is required.';
        if (val.trim().length < 20) return 'Message must be at least 20 characters.';
        return '';
      },
    };

    /* ---- Set / clear field error ---- */
    function setError(fieldId, msg) {
      const input = document.getElementById(fieldId);
      const error = document.getElementById(fieldId + 'Error');
      if (!input || !error) return;

      if (msg) {
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        error.textContent = msg;
      } else {
        input.classList.remove('error');
        input.setAttribute('aria-invalid', 'false');
        error.textContent = '';
      }
    }

    /* ---- Validate all fields ---- */
    function validateAll() {
      const fields = ['name', 'email', 'subject', 'message'];
      let valid = true;
      let firstInvalid = null;

      fields.forEach(id => {
        const el  = document.getElementById(id);
        const val = el ? el.value : '';
        const err = validators[id](val);
        setError(id, err);
        if (err) {
          valid = false;
          if (!firstInvalid) firstInvalid = el;
        }
      });

      /* Move focus to first invalid field for keyboard/SR users */
      if (firstInvalid) firstInvalid.focus();
      return valid;
    }

    /* ---- Live validation on blur + input ---- */
    ['name', 'email', 'subject', 'message'].forEach(id => {
      const input = document.getElementById(id);
      if (!input) return;

      input.addEventListener('blur', () => {
        setError(id, validators[id](input.value));
      });

      input.addEventListener('input', () => {
        /* Only re-validate while in error state to avoid nagging */
        if (input.classList.contains('error')) {
          setError(id, validators[id](input.value));
        }
      });
    });

    /* ---- Form submit ---- */
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateAll()) return;

      /* Loading state */
      const btnText    = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');

      submitBtn.disabled = true;
      if (btnText)    btnText.hidden    = true;
      if (btnLoading) btnLoading.hidden = false;

      try {
        /* Simulated async send — replace with fetch() or EmailJS */
        await new Promise(resolve => setTimeout(resolve, 1500));

        form.reset();

        /* Clear any remaining aria-invalid states */
        ['name', 'email', 'subject', 'message'].forEach(id => setError(id, ''));

        if (successMsg) {
          successMsg.hidden = false;
          /* Move focus to success message so SR users hear it */
          successMsg.setAttribute('tabindex', '-1');
          successMsg.focus();

          setTimeout(() => {
            successMsg.hidden = true;
          }, 6000);
        }
      } finally {
        /* Always restore button regardless of success/failure */
        submitBtn.disabled = false;
        if (btnText)    btnText.hidden    = false;
        if (btnLoading) btnLoading.hidden = true;
      }
    });
  });
})();
