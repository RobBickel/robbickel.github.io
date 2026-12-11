---
layout: page
title: Contact
permalink: /contact/
---

# Contact

<section id="book" class="book-call">
  <h2>Book a 20-minute call</h2>
  <p>Pick a time that suits you. We'll talk about the software your business runs on, what's worrying you, and whether my team is the right fit. You'll get a Google Meet link by email.</p>
  <div class="booker" data-api="https://traffikco.com/meet" data-slug="rob-intro">
    <p class="booker-tz"></p>
    <div class="booker-head">
      <p class="booker-month"></p>
      <div class="booker-nav">
        <button type="button" class="booker-prev" aria-label="Earlier dates" disabled>&larr;</button>
        <button type="button" class="booker-next" aria-label="Later dates" disabled>&rarr;</button>
      </div>
    </div>
    <div class="booker-days"></div>
    <div class="booker-times" aria-live="polite"></div>
    <form class="booker-form" hidden novalidate>
      <p class="booker-chosen"></p>
      <div class="form-row">
        <label>Your name <input name="name" autocomplete="name" required></label>
        <label>Email <input name="email" type="email" autocomplete="email" required></label>
      </div>
      <label><span>Anything to share before the call? <span class="optional">Optional</span></span>
        <textarea name="notes" rows="3" maxlength="2000"></textarea></label>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit" class="btn btn-action">Book the call</button>
      <p class="booker-status" aria-live="polite"></p>
    </form>
    <div class="booker-done" hidden tabindex="-1">
      <h3>You're booked</h3>
      <p><strong class="booker-when"></strong>. A confirmation with the Google Meet link is on its way to <span class="booker-email"></span>.</p>
      <p><a class="booker-manage" href="#" target="_blank" rel="noopener">Reschedule or cancel</a></p>
    </div>
    <noscript><p><a href="https://traffikco.com/meet/rob-intro">Pick a time on TraffikCo</a>.</p></noscript>
  </div>
  <script src="{{ site.github.url }}/assets/js/book-call.js" defer></script>
</section>

## Prefer to write it down?

Use the form below or email [{{ site.data.settings.email }}](mailto:{{ site.data.settings.email }}). You can also [message Rob on LinkedIn](https://linkedin.com/in/robbickel) or call [(541) 212-9788](tel:5412129788). A useful first note covers three things: what your company does, the systems you depend on, and what's prompting the question now.

{% include contact-form.html service="Managed software" %}
