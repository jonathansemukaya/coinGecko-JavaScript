import { filterAndDisplayCoins } from "../main.js";

export function setupSearchListeners() {
  const searchBar = document.querySelector('.js-search-bar');

  // Real-time search as user types (with debounce)
  let searchTimeout;
  searchBar.addEventListener('input', event => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      const searchTerm = event.target.value;
      filterAndDisplayCoins(searchTerm);

      // Optional: Update URL without page reload
      updateURL(searchTerm);
    }, 300);
  });

  // Enter key search (immediate)
  searchBar.addEventListener('keyup', event => {
    if (event.key === 'Enter') {
      const searchTerm = event.target.value;
      filterAndDisplayCoins(searchTerm);
      updateURL(searchTerm);
    };
  });
};


export function updateURL(searchTerm) {
  const url = new URL(window.location.href);
  if (searchTerm.trim()) {
    url.searchParams.get('search', searchTerm);
  } else {
    url.searchParams.delete('search');
  }
  window.history.replaceState({}, '', url.toString());

}