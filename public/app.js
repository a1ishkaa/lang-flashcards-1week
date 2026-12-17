const API_URL = '/api/cards';

const cardsContainer = document.getElementById('cards');
const statusText = document.getElementById('status');
const filterSelect = document.getElementById('language-filter');
const languageOptions = document.getElementById('language-options');
const form = document.getElementById('card-form');
const formMessage = document.getElementById('form-message');

let languages = [];
let currentFilter = '';

async function fetchCards(language) {
  let url = API_URL;
  if (language) {
    url = API_URL + '?language=' + encodeURIComponent(language);
  }

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}

function addLanguage(language) {
  if (!languages.includes(language)) {
    languages.push(language);
    languages.sort();
  }
}

function renderLanguages() {
  filterSelect.innerHTML = '<option value="">All languages</option>';
  languageOptions.innerHTML = '';

  for (const language of languages) {
    const filterOption = document.createElement('option');
    filterOption.value = language;
    filterOption.textContent = language;
    filterSelect.appendChild(filterOption);

    const listOption = document.createElement('option');
    listOption.value = language;
    languageOptions.appendChild(listOption);
  }

  filterSelect.value = currentFilter;
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function createCardElement(card) {
  const article = document.createElement('article');
  article.className = card.learned ? 'card learned' : 'card';

  const top = document.createElement('div');
  top.className = 'card-top';
  top.appendChild(createElement('span', 'badge', card.level));
  top.appendChild(createElement('span', '', card.language));

  article.appendChild(top);
  article.appendChild(createElement('h3', '', card.word));
  article.appendChild(createElement('p', 'translation', card.translation));

  if (card.example) {
    article.appendChild(createElement('p', 'example', '"' + card.example + '"'));
  }

  const bottom = document.createElement('div');
  bottom.className = 'card-bottom';
  bottom.appendChild(
    createElement('span', card.learned ? 'done' : '', card.learned ? 'Learned' : 'Still learning')
  );
  bottom.appendChild(createElement('span', '', 'Reviewed: ' + card.timesReviewed));
  article.appendChild(bottom);

  return article;
}

function renderCards(cards) {
  cardsContainer.innerHTML = '';

  if (cards.length === 0) {
    cardsContainer.appendChild(createElement('div', 'empty', 'No cards found for this filter.'));
  } else {
    for (const card of cards) {
      cardsContainer.appendChild(createCardElement(card));
    }
  }

  let text = 'Showing ' + cards.length + ' card(s)';
  if (currentFilter) {
    text += ' in ' + currentFilter;
  }
  statusText.textContent = text;
}

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = 'message ' + type;
  formMessage.hidden = false;
}

async function loadCards() {
  try {
    const cards = await fetchCards(currentFilter);
    renderCards(cards);
  } catch (error) {
    cardsContainer.innerHTML = '';
    statusText.textContent = 'Could not load cards: ' + error.message;
  }
}

async function init() {
  try {
    const cards = await fetchCards('');
    for (const card of cards) {
      addLanguage(card.language);
    }
    renderLanguages();
    renderCards(cards);
  } catch (error) {
    statusText.textContent = 'Could not load cards: ' + error.message;
  }
}

filterSelect.addEventListener('change', () => {
  currentFilter = filterSelect.value;
  loadCards();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formMessage.hidden = true;

  const newCard = {
    word: form.word.value,
    translation: form.translation.value,
    language: form.language.value,
    level: form.level.value,
    learned: form.learned.checked,
    timesReviewed: Number(form.timesReviewed.value),
    example: form.example.value,
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCard),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    addLanguage(data.language);
    form.reset();
    renderLanguages();
    await loadCards();
    showMessage('Card "' + data.word + '" was added', 'success');
  } catch (error) {
    showMessage(error.message, 'error');
  }
});

init();
