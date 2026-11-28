/* ==========================================================================
   FLISoL Medellín - Interacciones ligeras (sin dependencias externas)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initFilterableGallery();
  initLightbox();
  initCountdown2027();
  initFormLinks2027();
});

function initMobileNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-site-nav]');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('[data-dropdown-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.nav-item');
      if (!parent) return;
      const isOpen = parent.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function initCountdown2027() {
  const root = document.querySelector('[data-countdown]');
  if (!root) return;

  const cfg = window.FLISOL_2027_CONFIG || {};
  const targetStr = cfg.eventDateISO || root.getAttribute('data-countdown') || '2027-04-24T09:00:00-05:00';
  const targetMs = new Date(targetStr).getTime();
  if (Number.isNaN(targetMs)) return;

  const daysEl = root.querySelector('[data-cd-days]');
  const hoursEl = root.querySelector('[data-cd-hours]');
  const minsEl = root.querySelector('[data-cd-mins]');
  const secsEl = root.querySelector('[data-cd-secs]');

  const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

  const tick = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl) minsEl.textContent = pad(mins);
    if (secsEl) secsEl.textContent = pad(secs);
  };

  tick();
  window.setInterval(tick, 1000);
}

function initFormLinks2027() {
  const cfg = window.FLISOL_2027_CONFIG;
  if (!cfg || !cfg.forms) return;

  const email = cfg.contactEmail || 'flisolmedellinofficial@gmail.com';
  const fallbacks = {
    speakers: `mailto:${email}?subject=${encodeURIComponent('Propuesta de ponencia o taller - FLISoL Medellín 2027')}`,
    volunteers: `mailto:${email}?subject=${encodeURIComponent('Postulación de voluntariado - FLISoL Medellín 2027')}`,
    sponsors: `mailto:${email}?subject=${encodeURIComponent('Alianza o patrocinio - FLISoL Medellín 2027')}`,
    preregister: cfg.telegramUrl || 'https://t.me/comunidadflisolmedellin'
  };

  document.querySelectorAll('[data-form-key]').forEach((link) => {
    const key = link.getAttribute('data-form-key');
    const url = (cfg.forms[key] || '').trim();
    const note = link.closest('.call-card')?.querySelector('[data-form-note]');

    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      if (note) note.textContent = 'Formulario oficial activo';
    } else {
      link.href = fallbacks[key] || `mailto:${email}`;
      if (link.href.startsWith('http')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      if (note) {
        note.textContent = key === 'preregister'
          ? 'Mientras se publica el formulario, anunciaremos novedades en Telegram'
          : 'Formulario externo pendiente de enlace en assets/js/config-2027.js (respaldo por correo)';
      }
    }
  });
}

function initFilterableGallery() {
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const searchInput = document.querySelector('[data-filter-search]');
  const items = document.querySelectorAll('[data-filter-item]');
  const counter = document.querySelector('[data-filter-count]');
  if (!items.length) return;

  let activeCategory = 'all';

  const applyFilters = () => {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visible = 0;

    items.forEach((item) => {
      const category = (item.getAttribute('data-category') || '').toLowerCase();
      const haystack = (item.getAttribute('data-search') || item.textContent || '').toLowerCase();
      const matchCat = activeCategory === 'all' || category === activeCategory;
      const matchQuery = !query || haystack.includes(query);
      const show = matchCat && matchQuery;
      item.hidden = !show;
      if (show) visible += 1;
    });

    if (counter) {
      counter.textContent = `${visible} resultado${visible === 1 ? '' : 's'}`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter-btn') || 'all';
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  applyFilters();
}

function initLightbox() {
  const triggers = document.querySelectorAll('[data-lightbox-src]');
  if (!triggers.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Vista ampliada de imagen');
  overlay.innerHTML = `
    <div class="lightbox-inner">
      <button type="button" class="lightbox-close" aria-label="Cerrar">&times;</button>
      <img src="" alt="" />
      <p class="lightbox-caption"></p>
    </div>
  `;
  document.body.appendChild(overlay);

  const imgEl = overlay.querySelector('img');
  const captionEl = overlay.querySelector('.lightbox-caption');
  const closeBtn = overlay.querySelector('.lightbox-close');

  const close = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-lightbox-src');
      const caption = el.getAttribute('data-lightbox-caption') || '';
      if (!src) return;
      imgEl.src = src;
      imgEl.alt = caption;
      captionEl.textContent = caption;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) close();
  });
}
