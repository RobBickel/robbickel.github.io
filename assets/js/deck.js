// Slide decks on the page (_includes/slide-deck.html): one slide at a time, with previous/next, numbered tabs,
// arrow keys while the deck has focus, and swipe. Without this script every slide shows, stacked.
(function () {
  document.querySelectorAll('[data-deck]').forEach(function (deck) {
    var slides = deck.querySelectorAll('.slide');
    var tabs = deck.querySelectorAll('.deck-tabs button');
    var prev = deck.querySelector('.deck-prev'), next = deck.querySelector('.deck-next');
    var count = deck.querySelector('.deck-n');
    var i = 0, last = slides.length - 1;

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function show(n, focus) {
      i = Math.max(0, Math.min(last, n));
      slides.forEach(function (s, k) {
        var on = k === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
        s.inert = !on;
      });
      tabs.forEach(function (t, k) { t.setAttribute('aria-current', k === i ? 'step' : 'false'); });
      prev.disabled = i === 0; next.disabled = i === last;
      count.textContent = pad(i);
      if (focus) slides[i].focus({ preventScroll: true });
      try { history.replaceState(null, '', i ? '#step-' + i : location.pathname + location.search); } catch (e) {}
    }

    slides.forEach(function (s) { s.tabIndex = -1; });
    deck.querySelector('.deck-nav').hidden = false;
    deck.classList.add('is-ready');
    deck.tabIndex = 0;

    prev.addEventListener('click', function () { show(i - 1); });
    next.addEventListener('click', function () { show(i + 1); });
    deck.addEventListener('click', function (e) {
      var b = e.target.closest('[data-goto]');
      if (b) show(parseInt(b.getAttribute('data-goto'), 10), b.closest('.slide-agenda'));
    });
    deck.addEventListener('keydown', function (e) {
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { show(i + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { show(i - 1); e.preventDefault(); }
      else if (e.key === 'Home') { show(0); e.preventDefault(); }
      else if (e.key === 'End') { show(last); e.preventDefault(); }
    });

    var x0 = null, y0 = null;
    deck.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    deck.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    var m = /^#step-(\d+)$/.exec(location.hash);
    show(m ? parseInt(m[1], 10) : 0);
  });
})();
