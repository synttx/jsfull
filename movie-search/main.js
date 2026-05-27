const form = document.getElementById('movieForm');
const input = document.getElementById('movieInput');
const typeSelect = document.getElementById('typeSelect');
const list = document.getElementById('movieList');
const pagination = document.getElementById('pagination');
const statusMsg = document.getElementById('statusMessage');
const detailsCard = document.getElementById('detailsCard');
const detailsContent = document.getElementById('detailsContent');
const closeDetailsBtn = document.getElementById('closeDetailsBtn');

const API_KEY = 'bdb2fc16';
const BASE_URL = 'https://www.omdbapi.com/';

let currentQuery = '';
let currentType = '';
let currentPage = 1;

const showStatus = (text) => {
  statusMsg.textContent = text;
  statusMsg.style.display = 'block';
};

const hideStatus = () => {
  statusMsg.style.display = 'none';
};

const fetchMovies = (query, type, page) => {
  showStatus('Завантаження...');
  list.innerHTML = '';
  pagination.innerHTML = '';

  const url = `${BASE_URL}?s=${encodeURIComponent(query)}&type=${type}&page=${page}&apikey=${API_KEY}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      hideStatus();
      if (data.Response === 'True') {
        renderMovieList(data.Search);
        renderPagination(parseInt(data.totalResults));
      } else {
        showStatus('Movie not found!');
      }
    })
    .catch(err => {
      showStatus(`Помилка: ${err.message}`);
    });
};

const renderMovieList = (movies) => {
  list.innerHTML = '';
  movies.forEach(movie => {
    const item = document.createElement('div');
    item.className = 'movie-item';

    const posterSrc = movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/100x150?text=No+Poster';
    
    item.innerHTML = `
      <img src="${posterSrc}" alt="${movie.Title}" class="movie-poster">
      <div class="movie-info">
        <div class="movie-title">${movie.Title}</div>
        <div class="movie-meta">
          <span>${movie.Year}</span>
          <span class="movie-type-badge">${movie.Type}</span>
        </div>
      </div>
      <button class="details-btn" data-id="${movie.imdbID}">Details</button>
    `;
    list.appendChild(item);
  });
};

const renderPagination = (totalResults) => {
  pagination.innerHTML = '';
  const totalPages = Math.ceil(totalResults / 10);
  if (totalPages <= 1) return;

  const startPage = Math.max(1, currentPage - 4);
  const endPage = Math.min(totalPages, currentPage + 5);

  if (startPage > 1) {
    createPageButton(1, '1');
    if (startPage > 2) {
      const dots = document.createElement('span');
      dots.className = 'page-btn';
      dots.textContent = '...';
      dots.style.border = 'none';
      dots.style.background = 'none';
      pagination.appendChild(dots);
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    createPageButton(i, i.toString());
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      const dots = document.createElement('span');
      dots.className = 'page-btn';
      dots.textContent = '...';
      dots.style.border = 'none';
      dots.style.background = 'none';
      pagination.appendChild(dots);
    }
    createPageButton(totalPages, totalPages.toString());
  }
};

const createPageButton = (pageNumber, label) => {
  const btn = document.createElement('button');
  btn.className = `page-btn${pageNumber === currentPage ? ' active' : ''}`;
  btn.textContent = label;
  btn.addEventListener('click', () => {
    currentPage = pageNumber;
    fetchMovies(currentQuery, currentType, currentPage);
  });
  pagination.appendChild(btn);
};

const fetchMovieDetails = (imdbID) => {
  detailsContent.innerHTML = 'Завантаження деталей...';
  detailsCard.style.display = 'block';
  
  detailsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const url = `${BASE_URL}?i=${imdbID}&plot=full&apikey=${API_KEY}`;

  fetch(url)
    .then(res => res.json())
    .then(movie => {
      if (movie.Response === 'True') {
        const posterSrc = movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=No+Poster';
        detailsContent.innerHTML = `
          <div class="details-wrapper">
            <img src="${posterSrc}" alt="${movie.Title}" class="details-poster">
            <div class="details-info">
              <h2>${movie.Title}</h2>
              <div class="details-grid">
                <div class="details-label">Рік:</div>
                <div>${movie.Year}</div>
                <div class="details-label">Жанр:</div>
                <div>${movie.Genre}</div>
                <div class="details-label">Режисер:</div>
                <div>${movie.Director}</div>
                <div class="details-label">Сценарист:</div>
                <div>${movie.Writer}</div>
                <div class="details-label">Актори:</div>
                <div>${movie.Actors}</div>
                <div class="details-label">Рейтинг:</div>
                <div>${movie.imdbRating} / 10 (${movie.imdbVotes} голосів)</div>
              </div>
              <div class="details-plot">
                <strong>Сюжет:</strong><br>
                ${movie.Plot}
              </div>
            </div>
          </div>
        `;
      } else {
        detailsContent.textContent = 'Не вдалося завантажити деталі фільму.';
      }
    })
    .catch(err => {
      detailsContent.textContent = `Помилка завантаження: ${err.message}`;
    });
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  currentQuery = input.value.trim();
  currentType = typeSelect.value;
  currentPage = 1;
  detailsCard.style.display = 'none';

  if (currentQuery) {
    fetchMovies(currentQuery, currentType, currentPage);
  }
});

list.addEventListener('click', (e) => {
  if (e.target.classList.contains('details-btn')) {
    const imdbID = e.target.getAttribute('data-id');
    fetchMovieDetails(imdbID);
  }
});

closeDetailsBtn.addEventListener('click', () => {
  detailsCard.style.display = 'none';
});
