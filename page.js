const scene = document.querySelector('#scene');
const sceneMap = document.querySelector('#scene-map');
const sceneLabel = document.querySelector('#scene-label');
const inputLabel = scene.querySelector('.input-label');
const split = document.querySelector('#scene-split');
const expandScene = document.querySelector('#scene-enlarge');
const picker = document.querySelector('.task-picker');

function revealScene() {
  const value = split.valueAsNumber;
  scene.style.setProperty('--split', value + '%');
  inputLabel.hidden = value < 19;
  sceneLabel.hidden = value > 74;
  split.setAttribute('aria-valuetext', value + '% RGB, ' + (100 - value) + '% prediction');
}

// Before enhancement, each thumbnail links directly to the full prediction.
for (const link of picker.querySelectorAll('a')) {
  const thumbnail = link.querySelector('img');
  const description = thumbnail.alt;
  const name = link.dataset.task;
  const shortName = link.querySelector('span').textContent;
  const url = link.href;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = link.className;
  button.setAttribute('aria-label', name);
  button.setAttribute('aria-controls', scene.id);
  button.setAttribute('aria-pressed', 'false');
  thumbnail.alt = '';
  button.append(...link.childNodes);
  link.replaceWith(button);
  button.addEventListener('click', () => {
    picker.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    sceneMap.src = url;
    sceneMap.alt = description;
    sceneLabel.textContent = shortName;
    split.setAttribute('aria-label', 'Compare RGB with ' + name.toLowerCase());
    expandScene.href = url;
    expandScene.dataset.title = name;
    expandScene.setAttribute('aria-label', 'Enlarge ' + name.toLowerCase());
  });
}
picker.querySelector('button').click();
sceneMap.hidden = false;
scene.querySelector('.divider').hidden = false;
document.querySelector('.viewer-tools').hidden = false;
split.hidden = false;
scene.classList.add('is-interactive');
split.addEventListener('input', revealScene);
revealScene();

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
      const isPrediction = link.hasAttribute('data-compare-rgb');
      lightbox.classList.toggle('is-prediction', isPrediction);
      const sourceImage = isPrediction ? sceneMap : link.closest('figure').querySelector('img');
      image.alt = sourceImage.alt;
      image.src = link.href;
      original.href = link.href;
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
