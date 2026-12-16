// Book a call: the site's own booking UI on a TraffikCo scheduling link (no iframe).
// Reads open times from {api}/{slug}/slots and books with a JSON POST to {api}/{slug}. On success it
// dispatches `traffikco:booked` (bubbling) so the layout's GA4 / LinkedIn conversion hooks fire as before.
(function () {
  var root = document.querySelector('.booker');
  if (!root || !window.fetch) return;

  var api = root.getAttribute('data-api'), slug = root.getAttribute('data-slug');
  var fallback = api + '/' + slug;
  var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone) || 'America/Chicago';
  var $ = function (sel) { return root.querySelector(sel); };
  var daysEl = $('.booker-days'), timesEl = $('.booker-times'), monthEl = $('.booker-month');
  var form = $('.booker-form'), chosenEl = $('.booker-chosen'), statusEl = $('.booker-status'), doneEl = $('.booker-done');
  var prevBtn = $('.booker-prev'), nextBtn = $('.booker-next');
  var WINDOW = 14, from = today(), firstFrom = from, slots = {}, selectedDay = null, selected = null, more = false;

  // "Central", "Eastern", "Pacific"… from the visitor's zone; falls back to the IANA name.
  var zoneName = tz.replace(/_/g, ' ');
  try {
    var part = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longGeneric' }).formatToParts(new Date())
      .filter(function (x) { return x.type === 'timeZoneName'; })[0];
    if (part) zoneName = part.value.replace(/ Time$/, '');
  } catch (e) {}
  $('.booker-tz').textContent = 'Times shown in ' + zoneName;

  function fmt(d, opts) { return new Intl.DateTimeFormat('en-US', Object.assign({ timeZone: tz }, opts)).format(d); }
  function dayKey(d) { return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d); }
  function today() { return dayKey(new Date()); }
  function addDays(key, n) { var d = new Date(key + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function noon(key) { return new Date(key + 'T12:00:00Z'); }
  // Calendar-day labels: format the day's UTC noon in UTC, so no time zone can push it to a neighbouring date.
  function fmtDay(key, opts) { return new Intl.DateTimeFormat('en-US', Object.assign({ timeZone: 'UTC' }, opts)).format(noon(key)); }
  function hourIn(d) { return parseInt(fmt(d, { hour: 'numeric', hourCycle: 'h23' }), 10); }
  function failed(msg) {
    timesEl.innerHTML = '';
    var p = document.createElement('p'); p.className = 'booker-note';
    p.innerHTML = msg + ' <a href="' + fallback + '" target="_blank" rel="noopener">Book on TraffikCo instead</a>.';
    timesEl.appendChild(p);
  }

  function load() {
    daysEl.setAttribute('aria-busy', 'true');
    fetch(api + '/' + slug + '/slots?from=' + from + '&days=' + WINDOW + '&tz=' + encodeURIComponent(tz), { headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        slots = {}; more = !!d.more;
        (d.slots || []).forEach(function (iso) { var t = new Date(iso), k = dayKey(t); (slots[k] = slots[k] || []).push(t); });
        renderDays();
        var first = Object.keys(slots).sort()[0];
        pickDay(first || null);
        if (d.error) failed('Booking is unavailable right now.');
      })
      .catch(function () { daysEl.innerHTML = ''; failed('The calendar didn’t load.'); })
      .then(function () { daysEl.removeAttribute('aria-busy'); });
  }

  function renderDays() {
    daysEl.innerHTML = '';
    monthEl.textContent = fmtDay(from, { month: 'long', year: 'numeric' });
    for (var i = 0; i < WINDOW; i++) {
      var k = addDays(from, i), b = document.createElement('button'), n = (slots[k] || []).length;
      b.type = 'button'; b.className = 'booker-day'; b.dataset.day = k; b.disabled = !n;
      b.innerHTML = '<span>' + fmtDay(k, { weekday: 'short' }) + '</span><strong>' + fmtDay(k, { day: 'numeric' }) + '</strong>';
      b.setAttribute('aria-label', fmtDay(k, { weekday: 'long', month: 'long', day: 'numeric' }) + (n ? ', ' + n + ' times' : ', no times'));
      b.addEventListener('click', function () { pickDay(this.dataset.day, true); });
      daysEl.appendChild(b);
    }
    prevBtn.disabled = from <= firstFrom;
    nextBtn.disabled = !more;
  }

  // fromTap: a visitor chose the day. On a phone the times render below the fold, so bring them into view.
  function pickDay(k, fromTap) {
    selectedDay = k; selected = null; form.hidden = true;
    daysEl.querySelectorAll('.booker-day').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.day === k)); });
    timesEl.innerHTML = '';
    if (!k) { failed('No open times in these two weeks.'); return; }
    var h = document.createElement('p'); h.className = 'booker-dayname'; h.textContent = fmtDay(k, { weekday: 'long', month: 'long', day: 'numeric' });
    var hint = document.createElement('span'); hint.className = 'booker-hint'; hint.textContent = 'Choose a time';
    h.appendChild(hint);
    timesEl.appendChild(h);
    [['Morning', function (t) { return hourIn(t) < 12; }], ['Afternoon', function (t) { return hourIn(t) >= 12; }]].forEach(function (g) {
      var list = slots[k].filter(g[1]);
      if (!list.length) return;
      var label = document.createElement('p'); label.className = 'booker-label'; label.textContent = g[0];
      var grid = document.createElement('div'); grid.className = 'booker-grid';
      list.forEach(function (t) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'booker-time';
        b.textContent = fmt(t, { hour: 'numeric', minute: '2-digit' }); b.dataset.iso = t.toISOString();
        b.addEventListener('click', function () { pickTime(this); });
        grid.appendChild(b);
      });
      timesEl.appendChild(label); timesEl.appendChild(grid);
    });
    if (fromTap) {
      var first = timesEl.querySelector('.booker-time');
      if (first && first.getBoundingClientRect().bottom > window.innerHeight - 16) {
        timesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function pickTime(btn) {
    timesEl.querySelectorAll('.booker-time').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    selected = new Date(btn.dataset.iso);
    chosenEl.textContent = fmt(selected, { weekday: 'long', month: 'long', day: 'numeric' }) + ' at ' + fmt(selected, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
    form.hidden = false; statusEl.textContent = '';
    form.querySelector('input[name=name]').focus({ preventScroll: true });
    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  prevBtn.addEventListener('click', function () { from = addDays(from, -WINDOW); if (from < firstFrom) from = firstFrom; load(); });
  nextBtn.addEventListener('click', function () { from = addDays(from, WINDOW); load(); });

  // Attribution, as TraffikCo's own page records it: the ABM tag's visitor id, and UTMs + landing page + referrer.
  function touch() {
    var u = {};
    try { u = JSON.parse(sessionStorage.getItem('utm') || '{}'); } catch (e) {}
    new URLSearchParams(location.search).forEach(function (v, k) { if (k.indexOf('utm_') === 0 || /^(gclid|fbclid|li_fat_id|msclkid)$/.test(k)) u[k] = v; });
    u.landing = location.origin + location.pathname;
    if (document.referrer) u.referrer = document.referrer;
    var tv = ''; try { tv = localStorage.getItem('tk_abm_v') || ''; } catch (e) {}
    return { tv: tv, src: JSON.stringify(u) };
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!selected) return;
    var btn = form.querySelector('button[type=submit]'), fd = new FormData(form), t = touch();
    fd.set('start', selected.toISOString()); fd.set('tz', tz); fd.set('_tv', t.tv); fd.set('_src', t.src);
    btn.disabled = true; statusEl.textContent = 'Booking…';
    fetch(api + '/' + slug, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, status: r.status, d: d }; }); })
      .then(function (r) {
        if (!r.ok) {
          var errs = r.d && r.d.errors ? Object.keys(r.d.errors).map(function (k) { return r.d.errors[k][0]; }) : [];
          statusEl.textContent = errs.join(' ') || 'That didn’t go through. Please try again.';
          if (r.d && r.d.errors && r.d.errors.start) load(); // the time was just taken: refresh the open times
          return;
        }
        var manage = new URL(r.d.manage); manage.searchParams.delete('embed'); manage.searchParams.delete('booked');
        var when = new Date(r.d.start);
        root.classList.add('is-booked');
        doneEl.querySelector('.booker-when').textContent = fmt(when, { weekday: 'long', month: 'long', day: 'numeric' }) + ' at ' + fmt(when, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
        doneEl.querySelector('.booker-email').textContent = fd.get('email');
        doneEl.querySelector('.booker-manage').href = manage.toString();
        doneEl.hidden = false; doneEl.focus();
        root.dispatchEvent(new CustomEvent('traffikco:booked', { bubbles: true, detail: { slug: slug, start: r.d.start, duration: r.d.duration } }));
      })
      .catch(function () { statusEl.innerHTML = 'That didn’t go through. <a href="' + fallback + '" target="_blank" rel="noopener">Book on TraffikCo instead</a>.'; })
      .then(function () { btn.disabled = false; });
  });

  load();
})();
