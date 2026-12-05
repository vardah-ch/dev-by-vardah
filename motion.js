/* Motion layer (see motion.css). Form feedback only; off for reduced-motion visitors. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var d = document;

  function replay(el, cls, ms) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, ms);
  }

  /* Clear feedback: an invalid field gives a short shake */
  d.addEventListener('invalid', function (e) { replay(e.target, 'shake', 400); }, true);

  var form = d.getElementById('cform'), status = d.getElementById('cform-status');
  if (!form || !status) return;
  new MutationObserver(function () {
    if (!status.textContent) return;
    replay(status, 'pop', 400);
    if (/please add/i.test(status.textContent)) {
      form.querySelectorAll('input[name],textarea[name]').forEach(function (f) {
        var v = (f.value || '').trim();
        if (f.name === 'name' && !v || f.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || f.name === 'message' && v.length < 5) replay(f, 'shake', 400);
      });
    }
  }).observe(status, { childList: true, characterData: true, subtree: true });
})();
