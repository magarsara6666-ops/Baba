(() => {
  const root = document.querySelector('.ff-6ae5a87c6e4a3ea82039839a');
  const form = document.getElementById('guide-form');
  if (!root || !form) return;
  const submit = form.querySelector('[data-ff-el="submit"]');
  const status = document.getElementById('form-status');
  const language = document.getElementById('language');
  const languageField = document.getElementById('flodesk-language');
  const confirmation = status.innerHTML;
  const message = (ne, en) => `<span class="ne">${ne}</span><span class="en">${en}</span>`;
  let ready = false;
  let wasSubmitting = false;
  const syncLanguage = () => { languageField.value = language.value; };
  language.addEventListener('change', syncLanguage);
  syncLanguage();

  // The official handler disables native validation. Keep email and consent
  // checks before it receives the submit event, including keyboard submissions.
  form.addEventListener('submit', event => {
    syncLanguage();
    if (!ready || submit.disabled || !form.reportValidity()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  const showLoadError = () => {
    if (ready) return;
    submit.disabled = true;
    status.innerHTML = message('फारम लोड हुन सकेन। इन्टरनेट जाँच गरी पृष्ठ पुनः खोल्नुहोस्।', 'The signup form could not load. Check your connection and reload this page.');
  };
  const loadTimeout = window.setTimeout(showLoadError, 30000);
  const checkReady = () => {
    if (root.dataset.ffHandleStatus !== 'initialized' || ready) return;
    ready = true;
    window.clearTimeout(loadTimeout);
    submit.disabled = false;
    status.innerHTML = confirmation;
  };
  new MutationObserver(checkReady).observe(root, { attributes: true, attributeFilter: ['data-ff-handle-status'] });
  window.addEventListener('formHandled', checkReady);

  new MutationObserver(() => {
    const sending = ready && submit.disabled;
    form.setAttribute('aria-busy', String(sending));
    if (sending) {
      wasSubmitting = true;
      status.innerHTML = message('अनुरोध पठाइँदै छ…', 'Sending your request…');
    } else if (wasSubmitting) {
      wasSubmitting = false;
      if (root.dataset.ffStage === 'success') return;
      status.innerHTML = message('पुष्टि भएको छैन। देखाइएको त्रुटि सच्याउनुहोस् वा इन्टरनेट जाँच गरेर पुनः प्रयास गर्नुहोस्।', 'Signup has not been confirmed. Correct any displayed errors or check your connection and try again.');
    }
  }).observe(submit, { attributes: true, attributeFilter: ['disabled'] });

  new MutationObserver(() => {
    if (root.dataset.ffStage !== 'success') return;
    form.setAttribute('aria-busy', 'false');
    form.querySelector('[data-ff-el="success"]').focus();
  }).observe(root, { attributes: true, attributeFilter: ['data-ff-stage'] });

  // Use Flodesk's supplied runtime and form ID, preserving its confirmation,
  // anti-spam verification, configured segments, workflow and success redirect.
  (function(w, d, t, h, s, n) {
    w.FlodeskObject = n;
    const fn = function() { (w[n].q = w[n].q || []).push(arguments); };
    w[n] = w[n] || fn;
    const firstScript = d.getElementsByTagName(t)[0];
    const version = '?v=' + Math.floor(Date.now() / (120 * 1000)) * 60;
    const moduleScript = d.createElement(t);
    moduleScript.async = true;
    moduleScript.type = 'module';
    moduleScript.src = h + s + '.mjs' + version;
    moduleScript.addEventListener('error', showLoadError);
    firstScript.parentNode.insertBefore(moduleScript, firstScript);
    const legacyScript = d.createElement(t);
    legacyScript.async = true;
    legacyScript.noModule = true;
    legacyScript.src = h + s + '.js' + version;
    legacyScript.addEventListener('error', showLoadError);
    firstScript.parentNode.insertBefore(legacyScript, firstScript);
  })(window, document, 'script', 'https://assets.flodesk.com', '/universal', 'fd');
  window.fd('form:handle', {
    formId: '6ae5a87c6e4a3ea82039839a',
    rootEl: '.ff-6ae5a87c6e4a3ea82039839a',
    callback: error => { if (error) showLoadError(); }
  });
})();
