---
layout: page
title: Contact
permalink: /contact/
---

# Contact

<section id="book" class="book-call">
  <h2>Book a 20-minute call</h2>
  <p>Pick a time that suits you. We'll talk about the software your business runs on, what's worrying you, and whether my team is the right fit. You'll get a Google Meet link by email.</p>
  <div class="book-embed" data-traffikco-meet="rob-intro" data-title="Book a 20-minute call with Rob"></div>
  <script>
    // Pass the ad's UTMs (kept since the landing page) to the booking, so the CRM records where it came from.
    (function () {
      var el = document.currentScript.previousElementSibling, u = {};
      try { u = JSON.parse(sessionStorage.getItem('utm') || '{}'); } catch (e) {}
      new URLSearchParams(location.search).forEach(function (v, k) { if (k.indexOf('utm_') === 0) u[k] = v; });
      var qs = new URLSearchParams(u).toString();
      if (qs) el.setAttribute('data-params', qs);
    })();
  </script>
  <script src="https://traffikco.com/f/embed.js?v=2" async></script>
</section>

## Prefer to write it down?

Use the form below or email [{{ site.data.settings.email }}](mailto:{{ site.data.settings.email }}). You can also [message Rob on LinkedIn](https://linkedin.com/in/robbickel) or call [(541) 212-9788](tel:5412129788). A useful first note covers three things: what your company does, the systems you depend on, and what's prompting the question now.

{% include contact-form.html service="Managed software" %}
