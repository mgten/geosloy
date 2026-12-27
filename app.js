const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button')];
const gallery = document.querySelector('.examples');
const cards = gallery.querySelectorAll('article');
const statusText = filters.querySelector('[role="status"]');
const dialog = document.querySelector('dialog');
const storageKey = 'geosloy.region';

// Учебная форма проверяет поля только в браузере.
const feedback = document.querySelector('#feedback');
const feedbackStatus = feedback.querySelector('[role="status"]');
feedback.addEventListener('input', event => {
  feedbackStatus.textContent = '';
  const field = event.target;
  field.setCustomValidity(field.value && !field.value.trim() ? 'Введите текст.' : '');
});
feedback.addEventListener('submit', event => {
  event.preventDefault();
  feedbackStatus.textContent = 'Поля заполнены правильно. Сообщение не отправлено.';
});
feedback.querySelector('button').disabled = false;

function showRegion(region) {
  let count = 0;
  buttons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.value === region));
  });
  gallery.classList.toggle('filtered', region !== 'Все');
  cards.forEach(card => {
    card.hidden = region !== 'Все' && card.dataset.region !== region;
    if (!card.hidden) count++;
  });
  statusText.textContent = 'Показано ' + count + ' из ' + cards.length;
}

// Если браузер запретил хранилище, фильтр работает до перезагрузки.
let savedRegion = null;
try {
  savedRegion = localStorage.getItem(storageKey);
} catch {
  savedRegion = null;
}
showRegion(buttons.some(button => button.value === savedRegion) ? savedRegion : 'Все');
filters.hidden = false;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    gallery.classList.add('updating');
    showRegion(button.value);
    // Зафиксировать начальную прозрачность перед плавным появлением.
    gallery.getBoundingClientRect();
    gallery.classList.remove('updating');
    try {
      localStorage.setItem(storageKey, button.value);
    } catch {
      // Для показа карточек запись в хранилище не обязательна.
    }
  });
});

// Все шесть проектов используют одно окно и собственные данные из HTML.
cards.forEach(card => {
  const title = card.querySelector('h3').textContent;
  const more = document.createElement('button');
  more.type = 'button';
  more.textContent = 'Подробнее';
  more.setAttribute('aria-label', 'Подробнее — ' + title);
  more.setAttribute('aria-haspopup', 'dialog');
  card.append(more);

  more.addEventListener('click', () => {
    dialog.querySelector('h2').textContent = title;
    dialog.querySelector('.location').textContent = card.dataset.region;
    dialog.querySelector('.description').textContent = card.querySelector('.details').textContent;
    const image = card.querySelector('img');
    const preview = dialog.querySelector('img');
    preview.src = image.src;
    preview.alt = image.alt;
    dialog.showModal();
  });
});

// Скважины на учебной карте. Одна подсказка для всех отметок.
const map = document.querySelector('#map');
const info = map.querySelector('#well-info');
let selectedWell = null;

function closeWell() {
  if (!selectedWell) return;
  selectedWell.setAttribute('aria-expanded', 'false');
  info.hidden = true;
  selectedWell = null;
}

function toggleWell(well) {
  const wasOpen = selectedWell === well;
  closeWell();
  if (wasOpen) return;

  selectedWell = well;
  well.setAttribute('aria-expanded', 'true');
  info.hidden = false;
  info.querySelector('[role="status"]').textContent =
    well.getAttribute('aria-label') + '. ' + well.dataset.info;
}

map.querySelectorAll('.well').forEach(well => {
  well.addEventListener('click', () => toggleWell(well));
  well.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) toggleWell(well);
    }
  });
});

function dismissWell() {
  if (selectedWell) selectedWell.focus({ preventScroll: true });
  closeWell();
}

info.querySelector('button').addEventListener('click', dismissWell);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && selectedWell) dismissWell();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.well, #well-info')) closeWell();
});
map.addEventListener('focusout', event => {
  if (event.relatedTarget && !map.contains(event.relatedTarget)) closeWell();
});
