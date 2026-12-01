const gallery = document.querySelector('[data-gallery]');
const frames = Array.from(gallery.querySelectorAll('.gallery-frame'));
const play = gallery.querySelector('[data-gallery-play]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeIndex = 0;
let playing = !reducedMotion.matches;
let timer;

function showFrame(index) {
  activeIndex = index;
  frames.forEach((frame, position) => {
    const active = position === index;
    frame.classList.toggle('is-active', active);
    frame.setAttribute('aria-hidden', String(!active));
  });
}

function schedule() {
  window.clearInterval(timer);
  if (!playing || document.hidden) return;
  timer = window.setInterval(() => {
    showFrame((activeIndex + 1) % frames.length);
  }, 6500);
}

function updatePlayback() {
  play.textContent = playing ? 'Pause slideshow' : 'Play slideshow';
  schedule();
}

play.addEventListener('click', () => {
  playing = !playing;
  updatePlayback();
});

document.addEventListener('visibilitychange', schedule);
reducedMotion.addEventListener('change', event => {
  if (event.matches) {
    playing = false;
    updatePlayback();
  }
});

showFrame(0);
gallery.classList.add('gallery-ready');
play.hidden = false;
updatePlayback();
