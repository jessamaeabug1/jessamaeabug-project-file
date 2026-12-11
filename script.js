(function () {
  var form = document.getElementById('booking-form');
  var button = document.getElementById('submit');
  var success = document.getElementById('success');

  /* ---------- Error / disabled states (from the Figma component sheet) ---------- */
  var messages = {
    name: 'The name field is required.',
    email: 'The email field is required.',
    phone: 'The phone number field is required.',
    date: 'The date field is required.'
  };

  function setError(id, message) {
    var msg = document.getElementById(id + '-error');
    if (!msg) return;
    if (message) msg.textContent = message;
    msg.hidden = false;
    var control = document.getElementById(id);
    if (control) control.setAttribute('aria-invalid', 'true');
  }

  function clearError(id) {
    var msg = document.getElementById(id + '-error');
    if (msg) msg.hidden = true;
    var control = document.getElementById(id);
    if (control) control.removeAttribute('aria-invalid');
  }

  function setFormDisabled(disabled) {
    form.querySelectorAll('input, textarea').forEach(function (el) {
      el.disabled = disabled;
    });
    form.querySelectorAll('.segmented').forEach(function (group) {
      group.classList.toggle('is-disabled', disabled);
    });
  }

  // An error goes away as soon as the user changes the field
  Object.keys(messages).forEach(function (id) {
    var control = document.getElementById(id);
    control.addEventListener('input', function () { clearError(id); });
    control.addEventListener('change', function () { clearError(id); });
  });

  /* ---------- Sliding pink background on the segmented selectors ---------- */
  document.querySelectorAll('.segmented').forEach(function (group) {
    var radios = group.querySelectorAll('input[type="radio"]');
    radios.forEach(function (radio, index) {
      radio.addEventListener('change', function () {
        group.style.setProperty('--i', index);
      });
      if (radio.checked) group.style.setProperty('--i', index);
    });
  });

  /* ---------- Phone: digits only (numeric keypad on mobile) ---------- */
  var phone = document.getElementById('phone');
  phone.addEventListener('input', function () {
    phone.value = phone.value.replace(/\D/g, '');
  });
  phone.addEventListener('keypress', function (e) {
    if (e.key.length === 1 && !/\d/.test(e.key)) e.preventDefault();
  });

  /* ---------- Notes: grows from 2 lines up to 3 lines ---------- */
  var notes = document.getElementById('notes');
  notes.addEventListener('input', function () {
    notes.style.height = 'auto';
    notes.style.height = Math.min(Math.max(notes.scrollHeight, 64), 87) + 'px';
  });

  /* ---------- Submit ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    success.hidden = true;

    // Show the Error state on any required field that is empty
    var firstInvalid = null;
    Object.keys(messages).forEach(function (id) {
      var control = document.getElementById(id);
      if (control.value.trim() === '') {
        setError(id, messages[id]);
        if (!firstInvalid) firstInvalid = control;
      } else {
        clearError(id);
      }
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Loading button + Disabled state on the fields, then the success text
    button.classList.add('loading');
    setFormDisabled(true);
    setTimeout(function () {
      button.classList.remove('loading');
      setFormDisabled(false);
      success.hidden = false;
    }, 1200);
  });
})();
