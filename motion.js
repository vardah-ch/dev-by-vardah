/* Motion layer (see motion.css). Small, dependency-free, off for reduced-motion visitors. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var d = document;
  var PRESS = '.btn,.mail,.cform button,.menu-btn,.clink,.tile,.copy';

  /* 01 Squash & stretch: release springs back with a stretch */
  function release(e) {
    var t = e.target.closest && e.target.closest(PRESS);
    if (!t) return;
    t.classList.remove('spring'); void t.offsetWidth; t.classList.add('spring');
    setTimeout(function () { t.classList.remove('spring'); }, 520);
  }
  d.addEventListener('pointerup', release, true);
  d.addEventListener('pointercancel', release, true);

  /* 10 Exaggerated feedback: a ring and a spray of dots that fly out on arcs */
  var COLORS = ['#D48A9B', '#E9CFA9', '#F3D9DC', '#E7B9C1', '#C25A74'];
  function burst(x, y) {
    if (d.querySelectorAll('.fx-ring').length > 3) return;
    var ring = d.createElement('i'); ring.className = 'fx-ring'; ring.style.left = x + 'px'; ring.style.top = y + 'px';
    d.body.appendChild(ring);
    ring.animate([{ transform: 'scale(1)', opacity: .9 }, { transform: 'scale(4.2)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = function () { ring.remove(); };
    for (var i = 0; i < 10; i++) {
      var a = (Math.PI * 2 * i) / 10 + Math.random() * .5, r = 46 + Math.random() * 44, s = d.createElement('i');
      s.className = 'fx-dot'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = COLORS[i % COLORS.length];
      d.body.appendChild(s);
      var dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      s.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: 'translate(' + dx * .62 + 'px,' + (dy * .62 - 12) + 'px) scale(1.15)', opacity: 1, offset: .45 },
        { transform: 'translate(' + dx + 'px,' + (dy + 22) + 'px) scale(.2)', opacity: 0 }
      ], { duration: 560 + Math.random() * 200, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = (function (n) { return function () { n.remove(); }; })(s);
    }
  }
  d.addEventListener('click', function (e) {
    var t = e.target.closest('.btn,.mail,.cform button,.clink,.copy,.tile');
    if (!t) return;
    var x = e.clientX, y = e.clientY;
    if (!e.detail) { var r = t.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    burst(x, y);
  }, true);

  /* 10 Exaggerated feedback: wrong form input shakes, status messages pop */
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(function () { el.classList.remove('shake'); }, 560); }
  d.addEventListener('invalid', function (e) { shake(e.target); }, true);   /* native validation */
  var form = d.getElementById('cform'), status = d.getElementById('cform-status');
  if (form && status) {
    new MutationObserver(function () {
      if (!status.textContent) return;
      status.classList.remove('pop'); void status.offsetWidth; status.classList.add('pop');
      if (/please add/i.test(status.textContent)) {
        form.querySelectorAll('input[name],textarea[name]').forEach(function (f) {
          var v = (f.value || '').trim();
          if (f.name === 'name' && !v || f.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || f.name === 'message' && v.length < 5) shake(f);
        });
      }
    }).observe(status, { childList: true, characterData: true, subtree: true });
  }

  /* 10 + 08: the active nav pill pops when the section changes */
  var links = d.querySelectorAll('.links a');
  if (links.length) {
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        var a = m.target;
        if (a.getAttribute('aria-current') === 'true') { a.classList.remove('nav-pop'); void a.offsetWidth; a.classList.add('nav-pop'); setTimeout(function () { a.classList.remove('nav-pop'); }, 520); }
      });
    }).observe(d.querySelector('.links'), { attributes: true, attributeFilter: ['aria-current'], subtree: true });
  }

  /* 05 Follow through: tilting cards overshoot when the pointer leaves */
  d.querySelectorAll('[data-tilt]').forEach(function (el) {
    var timer;
    el.addEventListener('pointerenter', function () { clearTimeout(timer); el.classList.remove('settle'); });
    el.addEventListener('pointerleave', function () { el.classList.add('settle'); clearTimeout(timer); timer = setTimeout(function () { el.classList.remove('settle'); }, 1000); });
  });

  /* 09 Snappy timing: once a block has landed, hover no longer waits for its entrance stagger */
  d.querySelectorAll('.reveal').forEach(function (el) {
    var done = function () { setTimeout(function () { el.classList.add('settled'); }, 1400); };
    if (el.classList.contains('in')) { done(); return; }
    new MutationObserver(function (m, o) { if (el.classList.contains('in')) { o.disconnect(); done(); } }).observe(el, { attributes: true, attributeFilter: ['class'] });
  });
})();
