const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-track img');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let index = 0;
let startX = 0;
let currentX = 0;
let isDragging = false;

/* Atualiza posição */
function updateCarousel() {
  track.style.transition = 'transform 0.5s ease';
  track.style.transform = `translateX(-${index * 100}%)`;
}

/* Botões */
nextBtn.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + slides.length) % slides.length;
  updateCarousel();
});

/* TOUCH START */
track.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  isDragging = true;
  track.style.transition = 'none';
});

/* TOUCH MOVE */
track.addEventListener('touchmove', (e) => {
  if (!isDragging) return;

  currentX = e.touches[0].clientX;
  const diff = startX - currentX;
  track.style.transform = `translateX(calc(-${index * 100}% - ${diff}px))`;
});

/* TOUCH END */
track.addEventListener('touchend', () => {
  isDragging = false;
  const diff = startX - currentX;

  if (diff > 50) {
    index = (index + 1) % slides.length;
  } else if (diff < -50) {
    index = (index - 1 + slides.length) % slides.length;
  }

  updateCarousel();
});
