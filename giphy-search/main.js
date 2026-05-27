const form = document.getElementById('giphyForm');
const input = document.getElementById('giphyInput');
const grid = document.getElementById('gifGrid');
const statusMsg = document.getElementById('statusMessage');

const API_KEY = 'iMcnH5swubBuqmANew9p0rRz7ROP7cPN';
const LIMIT = 24;

const showStatus = (text) => {
  statusMsg.textContent = text;
  statusMsg.style.display = 'block';
};

const hideStatus = () => {
  statusMsg.style.display = 'none';
};

const renderGifs = (gifs) => {
  grid.innerHTML = '';
  if (gifs.length === 0) {
    showStatus('Нічого не знайдено за вашим запитом.');
    return;
  }

  gifs.forEach(gif => {
    const card = document.createElement('div');
    card.className = 'gif-card';

    const img = document.createElement('img');
    img.src = gif.images.fixed_height.url;
    img.alt = gif.title || 'GIF';

    const title = document.createElement('div');
    title.className = 'gif-title';
    title.textContent = gif.title || 'Без назви';

    card.appendChild(img);
    card.appendChild(title);
    grid.appendChild(card);
  });
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (!query) return;

  grid.innerHTML = '';
  showStatus('Завантаження...');

  const url = `https://api.giphy.com/gifs/search?api_key=${API_KEY}&q=${encodeURIComponent(query)}&limit=${LIMIT}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('Помилка завантаження даних');
      }
      return response.json();
    })
    .then(body => {
      hideStatus();
      renderGifs(body.data);
    })
    .catch(err => {
      showStatus(`Помилка: ${err.message}`);
    });
});
