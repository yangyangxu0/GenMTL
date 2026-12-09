const wipe = document.querySelector('#wipe');
const split = document.querySelector('#split');
const grip = wipe.querySelector('.grip');
const dragHint = document.querySelector('#drag-hint');

function updateSplit() {
  wipe.style.setProperty('--split', split.value + '%');
  split.setAttribute('aria-valuetext', split.value + '% RGB input');
}
split.addEventListener('input', updateSplit);
updateSplit();
split.hidden = false;
grip.hidden = false;
dragHint.hidden = false;

const lightbox = document.querySelector('#lightbox');
const image = document.querySelector('#lightbox-image');
const title = document.querySelector('#lightbox-title');
const original = document.querySelector('#lightbox-file');

if (typeof lightbox.showModal === 'function') {
  document.querySelectorAll('a[data-title]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      title.textContent = link.dataset.title;
      image.alt = link.closest('figure').querySelector('img').alt;
      image.src = link.href;
      original.href = link.href;
      lightbox.showModal();
    });
  });

  lightbox.addEventListener('click', event => {
    if (event.target !== lightbox) return;
    const rect = lightbox.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  });
}
