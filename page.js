const lightbox = document.querySelector('#lightbox');
const title = document.querySelector('#lightbox-title');
const image = document.querySelector('#lightbox-image');
const original = document.querySelector('#lightbox-file');
const taskControls = document.querySelector('#task-controls');
const taskSelect = document.querySelector('#inspect-task');
const pairInput = lightbox.querySelector('.pair-input');
const pairRGB = document.querySelector('#pair-rgb');
const overlay = document.querySelector('#rgb-overlay');
const divider = lightbox.querySelector('.divider');
const inputTag = lightbox.querySelector('.input-tag');
const outputTag = lightbox.querySelector('.output-tag');
const split = document.querySelector('#rgb-share');
const hint = document.querySelector('#inspect-hint');
let taskLinks = [];

function showSplit() {
  const value = split.valueAsNumber;
  lightbox.style.setProperty('--split', value + '%');
  inputTag.hidden = value < 19;
  outputTag.hidden = value > 74;
  split.setAttribute('aria-valuetext', value + '% RGB, ' + (100 - value) + '% prediction');
}

function loadImage(link) {
  const sourceImage = link.querySelector('img') || link.closest('figure').querySelector('img');
  image.src = link.href;
  image.alt = sourceImage.alt;
  original.href = link.href;
  if (link.dataset.task) {
    outputTag.textContent = link.dataset.task;
    split.setAttribute('aria-label', 'Compare RGB with ' + link.dataset.task.toLowerCase());
  }
}

function inspect(link) {
  const sample = link.closest('[data-example]');
  const isTask = link.hasAttribute('data-task');
  const mode = isTask ? sample.dataset.view : 'single';
  lightbox.dataset.mode = mode;
  title.textContent = isTask ? sample.dataset.example + ' predictions' : link.dataset.title;
  taskControls.hidden = !isTask;
  pairInput.hidden = mode !== 'pair';
  overlay.hidden = divider.hidden = split.hidden = mode !== 'wipe';
  inputTag.hidden = true;
  outputTag.hidden = !isTask;
  hint.textContent = '';

  if (isTask) {
    taskLinks = Array.from(sample.querySelectorAll('[data-task]'));
    taskSelect.replaceChildren(...taskLinks.map(item => new Option(item.dataset.task)));
    taskSelect.selectedIndex = taskLinks.indexOf(link);
    const input = sample.querySelector('[data-input] img');
    if (mode === 'wipe') {
      overlay.src = input.currentSrc || input.src;
      split.value = '45';
      showSplit();
      hint.textContent = 'Drag the divider or use the arrow keys.';
    } else {
      pairRGB.src = input.currentSrc || input.src;
      pairRGB.alt = input.alt;
      hint.textContent = 'RGB and prediction in their published framing.';
    }
  }
  loadImage(link);
  lightbox.showModal();
}

if (typeof lightbox.showModal === 'function') {
  document.querySelector('.nyud-sample .sample-hint').textContent = 'Select a prediction and drag to compare it with the RGB input.';
  document.querySelector('.pascal-sample .sample-hint').textContent = 'Select a prediction to inspect it alongside the RGB input.';
  document.querySelectorAll('a[data-task], a[data-title]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      inspect(link);
    });
  });
  split.addEventListener('input', showSplit);
  taskSelect.addEventListener('change', () => loadImage(taskLinks[taskSelect.selectedIndex]));
  lightbox.addEventListener('click', event => {
    if (event.target !== lightbox) return;
    const rect = lightbox.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  });
}

const copy = document.querySelector('#copy-citation');
const citation = document.querySelector('#citation-text');
const status = document.querySelector('#copy-status');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent + '\n');
    status.textContent = 'Citation copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Use your device’s copy command.';
  }
});
