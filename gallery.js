const gallery = document.querySelector('[data-gallery]');
const controls = gallery.querySelector('.gallery-controls');
const buttons = Array.from(controls.querySelectorAll('button'));
const frames = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));

function selectPhoto(activeIndex) {
  buttons.forEach((button, index) => {
    const active = index === activeIndex;
    button.setAttribute('aria-pressed', String(active));
    frames[index].hidden = !active;
  });
}

frames.forEach(frame => {
  const photo = frame.querySelector('.gallery-photo');
  const hideBrokenPhoto = () => { photo.hidden = true; };
  photo.addEventListener('error', hideBrokenPhoto, { once: true });
  if (photo.complete && photo.naturalWidth === 0) hideBrokenPhoto();
});

buttons.forEach((button, index) => {
  button.addEventListener('click', () => selectPhoto(index));
});

selectPhoto(0);
controls.hidden = false;
gallery.classList.add('gallery-ready');
