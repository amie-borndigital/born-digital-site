(function () {
  // Fade-up on load (hero) and as sections scroll into view
  var loadItems = document.querySelectorAll('.reveal-load');
  requestAnimationFrame(function () {
    loadItems.forEach(function (el) { el.classList.add('is-in'); });
  });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Mobile menu
  var menu = document.getElementById('mobile-menu');
  var openBtn = document.querySelector('.menu-btn');
  var closeBtn = menu && menu.querySelector('.menu-close');
  if (menu && openBtn && closeBtn) {

  function setMenu(open) {
    menu.hidden = !open;
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  }
  openBtn.addEventListener('click', function () { setMenu(true); });
  closeBtn.addEventListener('click', function () { setMenu(false); });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) setMenu(false);
  });
  }

  // Service carousel arrows, shown only when the cards overflow
  var row = document.querySelector('.service-row');
  var arrows = document.querySelector('.carousel-arrows');
  if (row && arrows) {
  var prev = arrows.querySelector('[data-dir="-1"]');
  var next = arrows.querySelector('[data-dir="1"]');

  function updateArrows() {
    var max = row.scrollWidth - row.clientWidth;
    arrows.hidden = max < 4;
    prev.disabled = row.scrollLeft <= 2;
    next.disabled = row.scrollLeft >= max - 2;
  }
  arrows.querySelectorAll('button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = row.querySelector('.service-card');
      var step = card ? card.offsetWidth + 24 : row.clientWidth;
      row.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  });
  row.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();
  }

  // Phone call bar, shown after scrolling 500px
  var bar = document.querySelector('.call-bar');
  if (bar) {
  var barLinks = bar.querySelectorAll('a');
  var barShown = false;
  function updateBar() {
    var show = window.scrollY > 500;
    if (show === barShown) return;
    barShown = show;
    bar.classList.toggle('is-shown', show);
    bar.setAttribute('aria-hidden', String(!show));
    barLinks.forEach(function (a) { a.tabIndex = show ? 0 : -1; });
  }
  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();
  }

  // Boiler card: go straight into the boiler questions with the postcode filled in
  // Works on any page: the form's action says where the funnel is (quote/ or ../quote/).
  document.querySelectorAll('.boiler-form').forEach(function (boilerForm) {
    var boilerPc = boilerForm.querySelector('input');
    var boilerNote = boilerForm.querySelector('.boiler-demo-note');
    boilerPc.addEventListener('input', function () {
      if (boilerNote) boilerNote.hidden = boilerPc.value.trim().toUpperCase() !== 'PO5 1AA';
    });
    boilerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var pc = boilerPc.value.trim().toUpperCase();
      window.location.href = boilerForm.getAttribute('action') + (pc ? '?postcode=' + encodeURIComponent(pc) : '') + '#/boiler-quote';
    });
  });

  // Example form: check the required fields, then show a note. Nothing is sent.
  var form = document.querySelector('.quote-form');
  if (form) {
  var note = form.querySelector('.form-note');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    form.querySelectorAll('[required]').forEach(function (field) {
      var bad = !field.value.trim();
      field.setAttribute('aria-invalid', String(bad));
      if (bad && !firstBad) firstBad = field;
    });
    if (firstBad) {
      note.classList.remove('is-success');
      note.textContent = 'Please add your name and phone number.';
      firstBad.focus();
      return;
    }
    note.classList.add('is-success');
    note.textContent = 'Thanks! This is an example website, so your enquiry has not been sent.';
    form.reset();
  });
  }
})();
