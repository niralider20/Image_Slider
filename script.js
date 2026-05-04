const slides = document.querySelectorAll('.slide');
const dotsEl = document.getElementById('dots');
const progressEl = document.getElementById('progress');
const total = slides.length;
let current = 0;
let timer = null;

const dots = [];

for (let i = 0; i < total; i++) {
  const d = document.createElement('button');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.setAttribute('aria-label', 'Slide ' + (i + 1));
  d.addEventListener('click', () => goTo(i));
  dotsEl.appendChild(d);
  dots.push(d);
}

function goTo(idx) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (idx + total) % total;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
  restartProgress();
}

function restartProgress() {
  progressEl.classList.remove('running');
  void progressEl.offsetWidth;
  progressEl.classList.add('running');
  clearTimeout(timer);
  timer = setTimeout(() => goTo(current + 1), 5000);
}

document.getElementById('prev').addEventListener('click', () => goTo(current - 1));
document.getElementById('next').addEventListener('click', () => goTo(current + 1));

const sliderEl = document.getElementById('slider');

sliderEl.addEventListener('mouseenter', () => {
  clearTimeout(timer);
  progressEl.style.animationPlayState = 'paused';
});

sliderEl.addEventListener('mouseleave', () => {
  progressEl.style.animationPlayState = 'running';
  timer = setTimeout(() => goTo(current + 1), 2800);
});

let touchStartX = 0;

sliderEl.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
});

sliderEl.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) {
    goTo(diff > 0 ? current + 1 : current - 1);
  }
});

restartProgress();
