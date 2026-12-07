const gallery = document.querySelector('[data-gallery]');
const frames = Array.from(gallery.querySelectorAll('.gallery-frame'));
const controls = gallery.querySelector('[data-gallery-controls]');
const play = gallery.querySelector('[data-gallery-play]');
const announcement = gallery.querySelector('[data-gallery-announcement]');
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

function moveFrame(step) {
  showFrame((activeIndex + step + frames.length) % frames.length);
}

function schedule() {
  window.clearInterval(timer);
  if (!playing || document.hidden) return;
  timer = window.setInterval(() => {
    moveFrame(1);
  }, 6500);
}

function updatePlayback() {
  play.textContent = playing ? 'Pause' : 'Play';
  schedule();
}

play.addEventListener('click', () => {
  playing = !playing;
  updatePlayback();
});

controls.querySelectorAll('[data-gallery-step]').forEach(button => {
  button.addEventListener('click', () => {
    playing = false;
    updatePlayback();
    moveFrame(Number(button.dataset.galleryStep));
    announcement.textContent = frames[activeIndex].querySelector('figcaption').textContent;
  });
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
controls.hidden = false;
updatePlayback();
