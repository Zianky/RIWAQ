const gallery = document.querySelector('[data-gallery]');
const controls = gallery.querySelector('.gallery-controls');
const buttons = Array.from(controls.querySelectorAll('button'));
const frames = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
const photos = frames.map(frame => frame.querySelector('.gallery-photo'));
const privacy = gallery.querySelector('.gallery-privacy');
const enable = gallery.querySelector('[data-gallery-enable]');
const hide = gallery.querySelector('[data-gallery-hide]');
let enabled = false;

function selectPhoto(activeIndex) {
  buttons.forEach((button, index) => {
    const active = index === activeIndex;
    button.setAttribute('aria-pressed', String(active));
    frames[index].hidden = !active;
  });
  if (!enabled) return;
  const photo = photos[activeIndex];
  if (!photo.hasAttribute('src')) photo.src = photo.dataset.src;
}

photos.forEach(photo => {
  photo.addEventListener('load', () => { photo.hidden = !enabled; });
  photo.addEventListener('error', () => { photo.hidden = true; });
});

buttons.forEach((button, index) => {
  button.addEventListener('click', () => selectPhoto(index));
});

enable.addEventListener('click', () => {
  enabled = true;
  privacy.hidden = true;
  controls.hidden = false;
  hide.hidden = false;
  selectPhoto(0);
  buttons[0].focus();
});

hide.addEventListener('click', () => {
  enabled = false;
  photos.forEach(photo => {
    photo.hidden = true;
    photo.removeAttribute('src');
  });
  controls.hidden = true;
  hide.hidden = true;
  privacy.hidden = false;
  selectPhoto(0);
  enable.focus();
});

gallery.classList.add('gallery-ready');
selectPhoto(0);
enable.hidden = false;
