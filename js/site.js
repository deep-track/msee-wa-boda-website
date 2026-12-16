// Msee wa Boda — small site script. No analytics, no cookies, no third-party requests.

// Put the business WhatsApp number here before launch, in international format
// without "+" or spaces, e.g. "2547XXXXXXXX". Until then, booking links go to #contact.
const WHATSAPP_NUMBER = '';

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

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        toggle.focus();
      }
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
