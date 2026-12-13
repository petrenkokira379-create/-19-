function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
}

function initPromoSlider() {
  const el = document.getElementById('promoSwiper');
  if (!el || typeof window.Swiper !== 'function') return null;
  return new window.Swiper(el, {
    slidesPerView: 1, spaceBetween: 16, loop: true,
    autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
    navigation: { nextEl: '.promo-next', prevEl: '.promo-prev' },
    breakpoints: { 640: { slidesPerView: 2, spaceBetween: 20 }, 1024: { slidesPerView: 3, spaceBetween: 24 } }
  });
}

function initScrollAnimations() {
  if (!window.AOS || typeof window.AOS.init !== 'function') return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.AOS.init({ disable: reduceMotion, duration: 550, easing: 'ease-out-cubic', once: true, offset: 40 });
  document.documentElement.classList.toggle('aos-ready', !reduceMotion);
}

function refreshScrollAnimations() {
  if (!window.AOS) return;
  // New product cards are inserted after AOS.init(); hard refresh registers them.
  if (typeof window.AOS.refreshHard === 'function') {
    window.AOS.refreshHard();
  } else if (typeof window.AOS.refresh === 'function') {
    window.AOS.refresh();
  }
}

function showToast(message, type = 'info') {
  const colors = { success: 'linear-gradient(135deg,#16a34a,#15803d)', error: 'linear-gradient(135deg,#dc2626,#b91c1c)', info: 'linear-gradient(135deg,#2563eb,#1d4ed8)' };
  if (typeof window.Toastify !== 'function') { console[type === 'error' ? 'error' : 'log'](`[${type}] ${message}`); return; }
  window.Toastify({ text: String(message), duration: 3500, close: true, gravity: 'top', position: 'right', stopOnFocus: true, style: { background: colors[type] || colors.info, borderRadius: '8px' } }).showToast();
}
