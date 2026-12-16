// Msee wa Boda — small site script. No analytics, no cookies, no third-party requests.

// The business WhatsApp number, international format without "+" or spaces, e.g. "2547XXXXXXXX".
// While empty, booking buttons scroll to the contact footer.
const WHATSAPP_NUMBER = '254796414653';

(function () {
  // WhatsApp links
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    if (WHATSAPP_NUMBER) {
      var text = a.getAttribute('data-wa');
      a.href = 'https://wa.me/' + WHATSAPP_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');
      a.rel = 'noopener';
    } else {
      a.href = '#contact';
    }
  });
  // Show the number in readable form, e.g. +254 7XX XXX XXX
  document.querySelectorAll('[data-wa-number]').forEach(function (el) {
    var n = WHATSAPP_NUMBER;
    el.textContent = n ? '+' + n.slice(0, 3) + ' ' + n.slice(3, 6) + ' ' + n.slice(6, 9) + ' ' + n.slice(9) : '';
  });

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    var setOpen = function (open) {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!links.classList.contains('is-open')); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
  }

  // Phone "Book on WhatsApp" button: only once the page's own booking button is off screen
  var float = document.querySelector('.wa-float');
  var firstCta = document.querySelector('.hero .btn');
  if (float && firstCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      float.classList.toggle('is-shown', !entries[0].isIntersecting);
    }).observe(firstCta);
  } else if (float) { float.classList.add('is-shown'); }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
