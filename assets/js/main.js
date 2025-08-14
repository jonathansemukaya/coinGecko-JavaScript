import { formatPriceChangePercentage, formatLargeNumbers } from "./utils/formatters.js";

let coinData = [];
let maxCoinsDisplayed = 4;


async function fetchCoinsInformation() {
  // Fetch data from coingecko API
  const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd');


  // Await response then log data in the console
  const coinsInfo = await response.json();
  console.log(coinsInfo);
  return coinsInfo;
}

// Generate HTML for only the first 4 coins in the list, then allow search for desired coins to be displayed

function renderCoins(filteredCoinData) {
  let defaultHTML = '';

  filteredCoinData.slice(0, maxCoinsDisplayed).forEach(coin => {
    const priceChange24H = coin.price_change_percentage_24h;
    const sign = priceChange24H > 0 ? "positive" : "negative";

    defaultHTML += `
        <div class="coin-card">
          <div class="coin-header">
            <div class="coin-icon">${coin.symbol}</div>
            <div class="coin-info">
              <h3>${coin.name}</h3>
              <span class="coin-symbol">${coin.symbol}</span>
            </div>
          </div>
          <div class="coin-price">$${coin.current_price}</div>
          <div class="coin-stats">
            <div class="stat">
              <div class="stat-label">24h Change</div>
              <div class="stat-value ${sign}">${formatPriceChangePercentage(priceChange24H)}%</div>
            </div>
            <div class="stat">
              <div class="stat-label">Volume</div>
              <div class="stat-value">$${formatLargeNumbers(coin.total_volume)}</div>
            </div>
            <div class="stat">
              <div class="stat-label">Market Cap</div>
              <div class="stat-value">$${formatLargeNumbers(coin.market_cap)}</div>
            </div>
          </div>
        </div>
      `;
  });

  document.querySelector('.js-coins-grid').innerHTML = defaultHTML;
}

function filterAndDisplayCoins(searchTerm = '') {
  let filteredCoinData = coinData;

  if (searchTerm.trim()) {
    filteredCoinData = coinData.filter(coin => {
      return coin.name.toLowerCase().includes(searchTerm.toLowerCase()) || coin.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }

  renderCoins(filteredCoinData);
};



async function loadPage() {

  try {
    coinData = await fetchCoinsInformation();

    // Check for initial search parameter in URL
    const url = new URL(window.location.href);
    const initialSearch = url.searchParams.get('search');

    if (initialSearch) {
      document.querySelector('.js-search-bar').value = initialSearch;
      filterAndDisplayCoins(initialSearch);
    } else {
      filterAndDisplayCoins(); // Displays all coins initially
    }

    // Setup search listeners
    setupSearchListeners();

  } catch (error) {
    console.error('Error loading coin data:', error);
  }
}



function setupSearchListeners() {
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

function updateURL(searchTerm) {
  const url = new URL(window.location.href);
  if (searchTerm.trim()) {
    url.searchParams.get('search', searchTerm);
  } else {
    url.searchParams.delete('search');
  }
  window.history.replaceState({}, '', url.toString());

}



loadPage();





