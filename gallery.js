const gallery = document.querySelector('[data-gallery]');
const controls = gallery.querySelector('.gallery-controls');
const choices = Array.from(controls.querySelectorAll('.gallery-choice'));
const frames = choices.map(button => document.getElementById(button.getAttribute('aria-controls')));
const play = controls.querySelector('[data-gallery-play]');
const status = gallery.querySelector('[data-gallery-status]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeIndex = 0;
let playing = !reducedMotion.matches;
let explicitlyStarted = false;
let timer;

function selectPhoto(index, announce = false) {
  activeIndex = index;
  choices.forEach((button, position) => {
    const active = position === activeIndex;
    button.setAttribute('aria-pressed', String(active));
    frames[position].hidden = !active;
  });
  if (announce) status.textContent = frames[index].querySelector('figcaption').textContent;
}

function schedule() {
  window.clearTimeout(timer);
  if (!playing || document.hidden) return;
  if (!explicitlyStarted && gallery.matches(':hover, :focus-within')) return;
  timer = window.setTimeout(() => {
    selectPhoto((activeIndex + 1) % frames.length);
    schedule();
  }, 7500);
}

function updatePlayback() {
  play.textContent = playing ? 'Pause slideshow' : 'Play slideshow';
  schedule();
}

choices.forEach((button, index) => {
  button.addEventListener('click', () => {
    playing = false;
    explicitlyStarted = false;
    selectPhoto(index, true);
    updatePlayback();
  });
});

play.addEventListener('click', () => {
  playing = !playing;
  explicitlyStarted = playing;
  updatePlayback();
});

gallery.addEventListener('pointerenter', schedule);
gallery.addEventListener('pointerleave', schedule);
gallery.addEventListener('focusin', schedule);
gallery.addEventListener('focusout', () => window.setTimeout(schedule, 0));
document.addEventListener('visibilitychange', schedule);
reducedMotion.addEventListener('change', event => {
  if (!event.matches) return;
  playing = false;
  explicitlyStarted = false;
  updatePlayback();
});

selectPhoto(0);
controls.hidden = false;
gallery.classList.add('gallery-ready');
updatePlayback();
