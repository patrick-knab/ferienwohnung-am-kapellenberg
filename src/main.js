// Local inline icons. No icon library is fetched from a third-party server.
const iconPaths = {
  'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  'phone': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .8 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.9.7 2.9.8a2 2 0 0 1 1.6 1.9Z"/>',
  'smartphone': '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  'map-pin': '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
  'wifi': '<path d="M5 12.6a10 10 0 0 1 14 0"/><path d="M8.5 16.1a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
  'car-front': '<path d="m5 17-1 4"/><path d="m19 17 1 4"/><path d="M5 17h14l-1.2-8.3A2 2 0 0 0 15.8 7H8.2a2 2 0 0 0-2 1.7Z"/><path d="M6 13h.01M18 13h.01"/>',
  'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h2V2"/><path d="M5 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v5h5"/><path d="M16 22v-7"/>',
  'mountain-snow': '<path d="m8 3 4 6 4-6"/><path d="m3 21 9-15 9 15Z"/><path d="m9 16 3-3 3 3"/>',
  'circle-check': '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  'check': '<path d="m5 12 4 4L19 6"/>',
  'sparkles': '<path d="m12 3-1 5-5 1 5 1 1 5 1-5 5-1-5-1Z"/>',
  'coffee': '<path d="M4 8h12v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"/><path d="M16 10h2a2 2 0 0 1 0 4h-2M6 2v3M10 2v3M14 2v3"/>',
  'map': '<path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3Z"/><path d="M9 3v15M15 6v15"/>',
  'calendar-check': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M9 16l2 2 4-4"/>',
  'utensils-crosses': '<path d="m3 2 6 6M9 2 3 8M3 8l6 6M9 8l-6 6M15 3v18M15 3l5 5"/>',
  'cooking-pot': '<path d="M4 10h16v5a8 8 0 0 1-16 0Z"/><path d="M8 6h8M12 6V3M2 12h2M20 12h2"/>',
  'flower-2': '<circle cx="12" cy="12" r="2"/><path d="M12 2c3 3 3 5 0 8-3-3-3-5 0-8ZM22 12c-3 3-5 3-8 0 3-3 5-3 8 0ZM12 22c-3-3-3-5 0-8 3 3 3 5 0 8ZM2 12c3-3 5-3 8 0-3 3-5 3-8 0Z"/>',
  'gift': '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M2 8h20M12 8H7a3 3 0 1 1 3-4c0 2-2 4-2 4M12 8h5a3 3 0 1 0-3-4c0 2 2 4 2 4"/>',
  'heart': '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z"/>',
  'waves': '<path d="M2 12c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
  'shopping-bag': '<path d="M6 8h12l-1 13H7Z"/><path d="M9 8a3 3 0 0 1 6 0"/>'
};
document.querySelectorAll('[data-lucide]').forEach((element) => {
  const path = iconPaths[element.dataset.lucide] || iconPaths.check;
  element.setAttribute('aria-hidden', 'true');
  element.innerHTML = `<svg viewBox="0 0 24 24" focusable="false">${path}</svg>`;
});

// Header Scroll Effect with Glassmorphism transition
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

// Menu button for tablets and phones (shown by CSS up to 1200px wide).
const headerNav = header?.querySelector('nav');
if (headerNav) {
  headerNav.id = headerNav.id || 'site-nav';
  const navToggle = document.createElement('button');
  navToggle.type = 'button';
  navToggle.className = 'nav-toggle';
  navToggle.setAttribute('aria-controls', headerNav.id);
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Menü / Menu');
  navToggle.innerHTML = `
    <svg class="icon-menu" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    <svg class="icon-close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
  header.appendChild(navToggle);

  const setNavOpen = (open) => {
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  };
  navToggle.addEventListener('click', () => setNavOpen(!header.classList.contains('nav-open')));
  headerNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setNavOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setNavOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setNavOpen(false);
  });
  window.matchMedia('(min-width: 1201px)').addEventListener('change', () => setNavOpen(false));
}

// Time-limited content: anything marked data-valid-until="YYYY-MM-DD" disappears from that day on
// (e.g. the old visitor's tax rate once the new one applies).
document.querySelectorAll('[data-valid-until]').forEach((element) => {
  const [year, month, day] = element.dataset.validUntil.split('-').map(Number);
  if (new Date() >= new Date(year, month - 1, day)) element.remove();
});

// Advanced Reveal Animations with Staggering
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Add a slight delay for elements that enter the viewport at the same time
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('active');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  // A low threshold so very tall blocks (e.g. the gallery on a phone) are still revealed.
  threshold: 0.02,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach((el, index) => {
  // Stagger elements that are likely in the same row
  if (!el.dataset.delay) {
    el.dataset.delay = (index % 3) * 150;
  }
  revealObserver.observe(el);
});

// Precise Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      // Sections bring their own top padding; anything else (e.g. the enquiry card) gets a little air.
      const offset = target.matches('section') ? headerHeight - 10 : headerHeight + 16;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Update URL hash without jump
      history.pushState(null, null, href);
    }
  });
});

// Lightbox for the gallery: next/previous buttons, arrow keys, swipe, Escape to close.
const galleryItems = [...document.querySelectorAll('.gallery-item')];
if (galleryItems.length > 0) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Bildergalerie / Photo gallery');
  lightbox.innerHTML = `
    <button type="button" class="lightbox-btn lightbox-close" aria-label="Schließen / Close">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button>
    <button type="button" class="lightbox-btn lightbox-prev" aria-label="Vorheriges Bild / Previous photo">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
    </button>
    <img class="lightbox-img" alt="">
    <button type="button" class="lightbox-btn lightbox-next" aria-label="Nächstes Bild / Next photo">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
    </button>
    <p class="lightbox-count" aria-live="polite"></p>`;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const counter = lightbox.querySelector('.lightbox-count');
  let current = 0;
  let opener = null;

  const show = (index) => {
    current = (index + galleryItems.length) % galleryItems.length;
    const img = galleryItems[current].querySelector('img');
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    counter.textContent = `${current + 1} / ${galleryItems.length}`;
  };
  const openLightbox = (index) => {
    opener = document.activeElement;
    show(index);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
  };
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    opener?.focus?.();
  };

  galleryItems.forEach((item, index) => {
    // Reachable and usable with the keyboard, not just the mouse.
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `${item.querySelector('img')?.alt || 'Foto'} – vergrößern / enlarge`);
    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });

  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  // A click on the dark backdrop closes; clicks on the photo or the buttons do not.
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'Tab') {
      // Keep the focus inside the dialog.
      const buttons = [...lightbox.querySelectorAll('button')];
      const position = buttons.indexOf(document.activeElement);
      event.preventDefault();
      buttons[(position + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
    }
  });

  // Swipe left/right on touch screens.
  let touchStartX = null;
  let touchStartY = null;
  lightbox.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });
  lightbox.addEventListener('touchend', (event) => {
    if (touchStartX === null) return;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

// Multi-language Support
// The choice is intentionally not stored in cookies or local storage. Instead it travels in the
// address (?lang=en), so it survives a change of page and a shared link opens in the same language.
const DEFAULT_LANG = 'de';
const SUPPORTED_LANGS = ['de', 'en'];
const langBtns = document.querySelectorAll('.lang-btn');

const withLang = (url, lang) => {
  if (lang === DEFAULT_LANG) url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  return url;
};

const setLanguage = (lang) => {
  document.body.className = document.body.className.replace(/lang-\w+/, '');
  document.body.classList.add(`lang-${lang}`);
  document.documentElement.lang = lang;
  langBtns.forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Carry the language to the other pages of this site …
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || /^(mailto|tel):/i.test(href)) return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    link.href = withLang(url, lang).toString();
  });
  // … and keep it in this page's address without adding a history entry.
  const here = withLang(new URL(window.location.href), lang);
  if (here.toString() !== window.location.href) history.replaceState(history.state, '', here);

  document.dispatchEvent(new CustomEvent('site:language', { detail: lang }));
};

const requestedLang = new URLSearchParams(window.location.search).get('lang');
setLanguage(SUPPORTED_LANGS.includes(requestedLang) ? requestedLang : DEFAULT_LANG);

langBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  });
});

// Third-party tour maps are requested only after an explicit click.
document.querySelectorAll('[data-external-script]').forEach((placeholder) => {
  const button = placeholder.querySelector('[data-load-external]');
  button?.addEventListener('click', () => {
    const script = document.createElement('script');
    script.src = placeholder.dataset.externalScript;
    script.async = true;
    placeholder.replaceChildren(script);
  });
});

// A mailto link opens the visitor's configured mail app; copying is a reliable fallback.
document.querySelectorAll('[data-copy-email]').forEach((button) => {
  button.addEventListener('click', async () => {
    const email = button.dataset.copyEmail;
    const status = button.parentElement?.querySelector('[data-copy-status]');
    const english = document.body.classList.contains('lang-en');
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = english ? 'Email address copied.' : 'E-Mail-Adresse wurde kopiert.';
    } catch {
      status.textContent = english ? `Please copy this email address: ${email}` : `Bitte kopieren Sie diese E-Mail-Adresse: ${email}`;
    }
  });
});

// Availability enquiry: nothing is sent to a server. The form only prepares an email in the
// visitor's own mail app, so no personal data reaches us before they press "send" there.
document.querySelectorAll('[data-inquiry-form]').forEach((form) => {
  const { arrival, departure, guests, name, message } = form.elements;
  const nightsEl = form.querySelector('[data-nights]');
  const status = form.querySelector('[data-inquiry-status]');
  const isEnglish = () => document.body.classList.contains('lang-en');

  const toISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const parse = (value) => (value ? new Date(`${value}T00:00:00`) : null);
  const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  const nightsBetween = (from, to) => Math.round((to - from) / 86400000);
  // English spells the month out ("Sat, 12 Jun 2027") so day and month cannot be mixed up.
  const formatDate = (date) => (isEnglish()
    ? date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    : date.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }));
  const nightsText = (nights) => (isEnglish()
    ? `${nights} ${nights === 1 ? 'night' : 'nights'}`
    : `${nights} ${nights === 1 ? 'Nacht' : 'Nächte'}`);

  const today = new Date();
  arrival.min = toISO(today);

  const sync = () => {
    const from = parse(arrival.value);
    departure.min = toISO(addDays(from || today, 1));
    if (from && departure.value && parse(departure.value) <= from) departure.value = '';
    const to = parse(departure.value);
    nightsEl.textContent = from && to ? nightsText(nightsBetween(from, to)) : '';
  };
  arrival.addEventListener('change', sync);
  departure.addEventListener('change', sync);
  document.addEventListener('site:language', sync);
  sync();

  // Offer select: labels follow the page language; a package button preselects its offer.
  const offer = form.elements.offer;
  const syncOffers = () => {
    [...offer.options].forEach((option) => {
      option.textContent = isEnglish() ? option.dataset.labelEn : option.dataset.labelDe;
    });
  };
  document.addEventListener('site:language', syncOffers);
  syncOffers();
  document.querySelectorAll('a[data-offer]').forEach((link) => {
    link.addEventListener('click', () => { offer.value = link.dataset.offer; });
  });

  const copyButton = form.querySelector('[data-inquiry-copy]');
  let prepared = '';
  copyButton.addEventListener('click', async () => {
    const english = isEnglish();
    try {
      await navigator.clipboard.writeText(prepared);
      status.textContent = english
        ? `Copied. Paste the text into a new email to ${form.dataset.email}.`
        : `Kopiert. Fügen Sie den Text in eine neue E-Mail an ${form.dataset.email} ein.`;
    } catch {
      status.textContent = english
        ? `Copying is not possible here. Please write to ${form.dataset.email} or call us.`
        : `Kopieren ist hier nicht möglich. Bitte schreiben Sie an ${form.dataset.email} oder rufen Sie uns an.`;
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const from = parse(arrival.value);
    const to = parse(departure.value);
    if (!from || !to || to <= from) return;
    const english = isEnglish();
    const note = message.value.trim();
    const chosen = offer.selectedOptions[0];
    const offerName = offer.value ? (english ? chosen.dataset.mailEn : chosen.dataset.mailDe) : '';

    // The fixed parts of the email use plain ASCII (no umlauts, no dashes): some versions of
    // Outlook show such characters from a mailto link as garbled text.
    const subject = english
      ? `Enquiry ${offerName || 'holiday apartment'}: ${formatDate(from)} to ${formatDate(to)}`
      : `Anfrage ${offerName || 'Ferienwohnung'}: ${formatDate(from)} bis ${formatDate(to)}`;
    const lines = english
      ? [
        'Dear Mr and Mrs Gieringer,',
        '',
        'is the holiday apartment on the Kapellenberg still available for these dates?',
        '',
        `Arrival: ${formatDate(from)}`,
        `Departure: ${formatDate(to)} (${nightsText(nightsBetween(from, to))})`,
        `Guests: ${guests.value}`,
        ...(offerName ? [`Offer: ${offerName}`] : []),
        ...(note ? ['', note] : []),
        '',
        'Thank you and kind regards',
        name.value.trim()
      ]
      : [
        'Guten Tag Frau und Herr Gieringer,',
        '',
        'ist die Ferienwohnung am Kapellenberg in diesem Zeitraum noch frei?',
        '',
        `Anreise: ${formatDate(from)}`,
        `Abreise: ${formatDate(to)}`,
        `Personen: ${guests.value}`,
        ...(offerName ? [`Angebot: ${offerName}`] : []),
        ...(note ? ['', note] : []),
        '',
        'Vielen Dank im Voraus',
        name.value.trim()
      ];

    const email = form.dataset.email;
    const body = lines.join('\r\n');
    prepared = `${english ? 'To' : 'An'}: ${email}\n${english ? 'Subject' : 'Betreff'}: ${subject}\n\n${lines.join('\n')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // Without a configured mail app nothing opens, so the prepared text can be copied instead.
    copyButton.hidden = false;
    status.textContent = english
      ? 'Your email app should open now. Nothing happened? Then copy the enquiry text and send it from your own email account.'
      : 'Ihr E-Mail-Programm sollte sich jetzt öffnen. Es passiert nichts? Dann kopieren Sie den Text der Anfrage und senden Sie ihn aus Ihrem eigenen E-Mail-Postfach.';
  });
});
