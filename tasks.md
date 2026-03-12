<div class="section-slider">
  <nav class="slider-nav">
    <a href="#slide-1" class="nav-btn">Prev</a>
    <a href="#slide-2" class="nav-btn">Next</a>
  </nav>

  <div class="slider-container">
    <div class="slide" id="slide-1">
      <picture>...</picture>
    </div>
    <div class="slide" id="slide-2">
      <picture>...</picture>
    </div>
    </div>
</div>

.section-slider .slider-container {
  display: flex;
  gap: var(--_slide-gap);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
}


Ответ Gemini
Для керування прокруткою через кнопки у сучасному CSS використовується властивість scroll-timeline (або scroll-view) у поєднанні з новими функціями CSS-тригерів, але для функціональних кнопок Prev/Next (щоб вони реально гортали контент) стандартний Scroll Snap все ще потребує або <a> з якорями, або JS.

Однак, якщо ти хочеш реалізувати це на чистому CSS за допомогою сучасних API, найкращий спосіб — це використання Scroll Snap та ідентифікаторів.

1. HTML: Додавання ID та кнопок
Додай ID кожному слайду та посилання на них.

HTML
<div class="section-slider">
  <nav class="slider-nav">
    <a href="#slide-1" class="nav-btn">Prev</a>
    <a href="#slide-2" class="nav-btn">Next</a>
  </nav>

  <div class="slider-container">
    <div class="slide" id="slide-1">
      <picture>...</picture>
    </div>
    <div class="slide" id="slide-2">
      <picture>...</picture>
    </div>
    </div>
</div>
2. CSS: Плавна прокрутка
Ти вже використовуєш scroll-behavior: smooth, що змушує браузер плавно переходити до слайда при кліку на посилання-якір.

CSS
.section-slider .slider-container {
  display: flex;
  gap: var(--_slide-gap);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
}
3. "Новий API": CSS Anchor Positioning (якщо кнопки мають бути прив'язані до слайдів)
Якщо ти мав на увазі Anchor Positioning API, то він дозволяє кнопкам "ліпитися" до країв контейнера або конкретних елементів без position: relative на батьківському елементі.


.slider-container {
  anchor-name: --main-slider;
}

.nav-btn-next {
  position: absolute;
  position-anchor: --main-slider;
  right: anchor(right);
  top: anchor(center);
}


4. Scroll-driven Animations для індикації
Можна додати прогрес-бар або активний стан кнопок, який змінюється залежно від прокрутки, використовуючи animation-timeline: scroll().


.nav-btn {
  animation: highlight linear both;
  animation-timeline: --main-slider; /* потребує scroll-timeline на контейнері */
}

@keyframes highlight {
  from { opacity: 0.5; }
  to { opacity: 1; }
}