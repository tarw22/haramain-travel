/**
 * HaramainTravel — Contact & Consultation Form Validation (Bilingual EN / ID, Demo Mode)
 * Validates inputs, displays accessible inline errors, and shows a clear UAT demo confirmation.
 */

(function () {
  'use strict';

  const MESSAGES = {
    en: {
      nameRequired: 'Please enter your full name.',
      nameShort: 'Full name must be at least 3 characters.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address (e.g., name@example.com).',
      phoneRequired: 'Please enter a WhatsApp or phone number.',
      phoneInvalid: 'Please enter a valid phone number (9 to 15 digits).',
      pkgRequired: 'Please select a package category or sample package.',
      msgRequired: 'Please enter your questions or consultation notes.',
      msgShort: 'Please provide at least 15 characters so we can review your inquiry.',
      consentRequired: 'Please acknowledge that this is an academic UI/UX demo form.',
      flexible: 'Flexible / Not specified',
      refLabel: 'Simulated Reference:',
      nameLabel: 'Name:',
      emailLabel: 'Email:',
      pkgLabel: 'Selected Interest:',
      windowLabel: 'Preferred Window:'
    },
    id: {
      nameRequired: 'Silakan masukkan nama lengkap Anda.',
      nameShort: 'Nama lengkap minimal terdiri dari 3 karakter.',
      emailRequired: 'Silakan masukkan alamat email Anda.',
      emailInvalid: 'Masukkan alamat email yang valid (contoh: nama@contoh.com).',
      phoneRequired: 'Silakan masukkan nomor WhatsApp atau telepon.',
      phoneInvalid: 'Masukkan nomor telepon yang valid (9 hingga 15 digit).',
      pkgRequired: 'Silakan pilih kategori atau paket sampel.',
      msgRequired: 'Silakan tuliskan pertanyaan atau catatan konsultasi Anda.',
      msgShort: 'Mohon isi minimal 15 karakter agar catatan Anda dapat ditinjau.',
      consentRequired: 'Mohon centang persetujuan bahwa ini adalah formulir demo UI/UX akademik.',
      flexible: 'Fleksibel / Belum ditentukan',
      refLabel: 'Referensi Simulasi:',
      nameLabel: 'Nama:',
      emailLabel: 'Email:',
      pkgLabel: 'Minat Paket:',
      windowLabel: 'Rencana Keberangkatan:'
    }
  };

  function getLang() {
    return window.HaramainI18n && typeof window.HaramainI18n.getLang === 'function'
      ? window.HaramainI18n.getLang()
      : 'en';
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const packageInterest = document.getElementById('packageInterest');
    const departurePlan = document.getElementById('departurePlan');
    const message = document.getElementById('message');
    const consent = document.getElementById('consent');
    const successBox = document.getElementById('form-success');
    const summaryEl = document.getElementById('form-success-summary');
    const resetBtn = document.getElementById('new-inquiry-btn');

    let lastSubmitted = null;

    const params = new URLSearchParams(window.location.search);
    const pkgParam = params.get('package');
    if (pkgParam && packageInterest) {
      const matchingOption = Array.from(packageInterest.options).find(
        (opt) => opt.value === pkgParam
      );
      if (matchingOption) {
        packageInterest.value = pkgParam;
      }
    }

    const msg = () => MESSAGES[getLang()] || MESSAGES.en;

    const setFieldError = (inputEl, errorId, errorMsg) => {
      const errorEl = document.getElementById(errorId);
      if (errorMsg) {
        inputEl.classList.add('is-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = errorMsg;
        return false;
      }
      inputEl.classList.remove('is-invalid');
      inputEl.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
      return true;
    };

    const validateName = () => {
      const val = fullName.value.trim();
      if (!val) return setFieldError(fullName, 'error-fullName', msg().nameRequired);
      if (val.length < 3) return setFieldError(fullName, 'error-fullName', msg().nameShort);
      return setFieldError(fullName, 'error-fullName', '');
    };

    const validateEmail = () => {
      const val = email.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!val) return setFieldError(email, 'error-email', msg().emailRequired);
      if (!emailRegex.test(val)) return setFieldError(email, 'error-email', msg().emailInvalid);
      return setFieldError(email, 'error-email', '');
    };

    const validatePhone = () => {
      const val = phone.value.trim();
      const digits = val.replace(/\D/g, '');
      if (!val) return setFieldError(phone, 'error-phone', msg().phoneRequired);
      if (digits.length < 9 || digits.length > 15) {
        return setFieldError(phone, 'error-phone', msg().phoneInvalid);
      }
      return setFieldError(phone, 'error-phone', '');
    };

    const validatePackage = () => {
      if (!packageInterest.value) {
        return setFieldError(packageInterest, 'error-packageInterest', msg().pkgRequired);
      }
      return setFieldError(packageInterest, 'error-packageInterest', '');
    };

    const validateMessage = () => {
      const val = message.value.trim();
      if (!val) return setFieldError(message, 'error-message', msg().msgRequired);
      if (val.length < 15) return setFieldError(message, 'error-message', msg().msgShort);
      return setFieldError(message, 'error-message', '');
    };

    const validateConsent = () => {
      const errorEl = document.getElementById('error-consent');
      if (!consent.checked) {
        consent.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = msg().consentRequired;
        return false;
      }
      consent.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
      return true;
    };

    const renderSuccessSummary = () => {
      if (!summaryEl || !lastSubmitted) return;
      const m = msg();
      summaryEl.innerHTML = `
        <strong>${m.refLabel}</strong> ${lastSubmitted.ref}<br />
        <strong>${m.nameLabel}</strong> ${escapeHtml(lastSubmitted.name)}<br />
        <strong>${m.emailLabel}</strong> ${escapeHtml(lastSubmitted.email)}<br />
        <strong>${m.pkgLabel}</strong> ${escapeHtml(lastSubmitted.pkgLabel)}<br />
        <strong>${m.windowLabel}</strong> ${escapeHtml(lastSubmitted.window || m.flexible)}
      `;
    };

    fullName.addEventListener('blur', validateName);
    email.addEventListener('blur', validateEmail);
    phone.addEventListener('blur', validatePhone);
    packageInterest.addEventListener('change', validatePackage);
    message.addEventListener('blur', validateMessage);
    consent.addEventListener('change', validateConsent);

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validatePackage(),
        validateMessage(),
        validateConsent()
      ];

      if (checks.includes(false)) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const selectedLabel = packageInterest.options[packageInterest.selectedIndex].text;
      const departureVal = departurePlan && departurePlan.value ? departurePlan.value.trim() : '';

      lastSubmitted = {
        ref: `HT-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
        name: fullName.value.trim(),
        email: email.value.trim(),
        pkgLabel: selectedLabel,
        window: departureVal
      };

      renderSuccessSummary();

      form.style.display = 'none';
      if (successBox) {
        successBox.classList.add('is-visible');
        successBox.setAttribute('tabindex', '-1');
        successBox.focus();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        lastSubmitted = null;
        form.reset();
        form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
        form.querySelectorAll('.form-error').forEach((el) => { el.textContent = ''; });
        if (successBox) successBox.classList.remove('is-visible');
        form.style.display = '';
        fullName.focus();
      });
    }

    window.addEventListener('haramain:langchange', () => {
      if (lastSubmitted) {
        renderSuccessSummary();
      } else {
        // Refresh currently visible error messages into active language
        if (fullName.getAttribute('aria-invalid') === 'true') validateName();
        if (email.getAttribute('aria-invalid') === 'true') validateEmail();
        if (phone.getAttribute('aria-invalid') === 'true') validatePhone();
        if (packageInterest.getAttribute('aria-invalid') === 'true') validatePackage();
        if (message.getAttribute('aria-invalid') === 'true') validateMessage();
        if (consent.getAttribute('aria-invalid') === 'true') validateConsent();
      }
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  document.addEventListener('DOMContentLoaded', initContactForm);
})();
