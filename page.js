const lightbox = document.querySelector('#lightbox');
const image = document.querySelector('#lightbox-image');
const title = document.querySelector('#lightbox-title');
const original = document.querySelector('#lightbox-file');
const overlay = document.querySelector('#rgb-overlay');
const controls = document.querySelector('#rgb-controls');
const slider = document.querySelector('#rgb-share');
const percentage = controls.querySelector('output');

function showRGBShare() {
  const percent = slider.value + '%';
  overlay.style.clipPath = 'inset(0 calc(100% - ' + percent + ') 0 0)';
  percentage.value = percent + ' RGB';
  slider.setAttribute('aria-valuetext', percent + ' RGB input');
}
slider.addEventListener('input', showRGBShare);

if (typeof lightbox.showModal === 'function') {
  document.querySelectorAll('a[data-title]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      title.textContent = link.dataset.title;
      const sourceImage = link.querySelector('img') || link.closest('figure').querySelector('img');
      image.alt = sourceImage.alt;
      image.src = link.href;
      original.href = link.href;
      const isPrediction = Boolean(link.closest('.predictions'));
      overlay.hidden = !isPrediction;
      controls.hidden = !isPrediction;
      slider.value = '0';
      showRGBShare();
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
