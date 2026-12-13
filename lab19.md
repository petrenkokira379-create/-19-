# Лабораторна робота №19

**Тема:** Використання готових рішень — підключення сторонніх UI-бібліотек і плагінів через CDN.  
**Проєкт:** інтернет-магазин TechShop на основі лабораторної роботи №18.

## Реалізовано

- Swiper із промо-слайдами товарів, пагінацією, стрілками, автопрокруткою та адаптивною кількістю слайдів.
- Lucide Icons для елементів інтерфейсу; іконки повторно ініціалізуються після динамічного рендерингу.
- AOS для появи секцій і карток каталогу. Нові елементи реєструються через `AOS.refreshHard()` (або `AOS.refresh()` як резервний варіант); враховано `prefers-reduced-motion`.
- Toastify для сповіщень кошика, помилок, оформлення замовлення та копіювання DTO.
- CSS-змінні теми застосовуються до слайдера та карток. Якщо AOS не запустився, вміст сторінки лишається видимим.
- Кнопка копіювання JSON DTO з ЛР №18 зберігає свою функцію та показує toast.

## Підключення CDN

CSS бібліотек підключені в `<head>` перед власним `style.css`; їхні скрипти стоять перед локальними файлами внизу `index.html`.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">
<link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css">
<link rel="stylesheet" href="assets/css/style.css">

<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
<script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
<script src="https://cdn.jsdelivr.net/npm/toastify-js"></script>
<script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>
<script src="assets/scripts/orderService.js"></script>
<script src="assets/scripts/uiPlugins.js"></script>
<script src="assets/scripts/main.js"></script>
```

Версії бібліотек зафіксовані в URL, щоб зміни `latest` не впливали непомітно на сторінку.

## Функції модуля `uiPlugins.js`

```js
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function initPromoSlider() {
  const el = document.getElementById('promoSwiper');
  if (!el || typeof window.Swiper !== 'function') return null;
  return new window.Swiper(el, {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
    navigation: { nextEl: '.promo-next', prevEl: '.promo-prev' },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });
}

function showToast(message, type = 'info') {
  if (typeof window.Toastify !== 'function') {
    console.log(`[${type}] ${message}`);
    return;
  }
  const backgrounds = {
    success: 'linear-gradient(135deg,#16a34a,#15803d)',
    error: 'linear-gradient(135deg,#dc2626,#b91c1c)',
    info: 'linear-gradient(135deg,#2563eb,#1d4ed8)'
  };
  window.Toastify({
    text: String(message), duration: 3500, close: true,
    gravity: 'top', position: 'right',
    style: { background: backgrounds[type] || backgrounds.info }
  }).showToast();
}
```

`initPromoSlider()` налаштовує слайдер і перевіряє доступність Swiper. `refreshIcons()` оновлює SVG Lucide у щойно створених елементах. `showToast()` показує кольорове сповіщення та використовує консоль як резервний варіант, коли Toastify недоступний.

## Скріншоти

Світла тема:

![TechShop у світлій темі](screenshots/lab19-light-theme.png)

Темна тема:

![TechShop у темній темі](screenshots/lab19-dark-theme.png)

Toast після оформлення замовлення:

![Toastify після оформлення замовлення](screenshots/lab19-order-toast.png)

На наданих скриншотах фотографії товарів видно в каталозі. Окремого скриншота вкладки Network серед отриманих зображень немає, тому статуси HTTP ресурсів тут не стверджуються. Для повного доказу в DevTools відкрийте Network, перезавантажте сторінку та збережіть зображення зі статусами CDN-файлів (200 або 304).

## Відповіді на контрольні запитання

1. **Що таке CDN і які його переваги та ризики?** CDN — мережа серверів, що доставляє файли з вузла, розташованого ближче до користувача. CDN спрощує підключення бібліотек і може пришвидшити завантаження. Недоліки — залежність від мережі та стороннього сервісу, можливі збої, ризики ланцюга постачання й приватності запитів. Локальні файли дають більше контролю та працюють без зовнішнього CDN, але їх потрібно оновлювати й зберігати в проєкті.
2. **Навіщо фіксувати версію замість `latest`?** Фіксована версія робить збірку передбачуваною. `latest` може змінитися й порушити сумісність або вигляд сторінки.
3. **Для чого `integrity` і `crossorigin="anonymous"`?** `integrity` дає браузеру хеш для перевірки, що ресурс не був змінений. `crossorigin="anonymous"` дозволяє завантажити ресурс із іншого домену без передавання облікових даних, що потрібно для перевірки SRI. У цій роботі неперевірені хеші SRI не додавалися.
4. **Чому важливий порядок CSS та JS?** CSS бібліотек треба завантажити перед власними стилями, щоб проєкт міг їх перевизначити. Локальний JavaScript має виконуватися після бібліотек, API яких він викликає.
5. **Навіщо повторно викликати Lucide та AOS після `innerHTML`?** Після заміни розмітки створені іконки SVG зникають, а нові AOS-елементи ще не зареєстровані. Повторний виклик обробляє нові вузли та їхні позиції.
6. **Навіщо перевіряти наявність плагінів?** CDN може бути заблокований або тимчасово недоступний. Перевірки не дають необов’язковим ефектам зламати основні функції каталогу й кошика.
7. **Коли використовувати CDN, а коли npm і збирач?** CDN зручний для малих навчальних сторінок і прототипів. npm і збирач доречні для більших застосунків, модульної розробки, керування версіями, оптимізації та офлайн-збірок.
