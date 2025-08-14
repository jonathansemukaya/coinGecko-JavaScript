import { formatPriceChangePercentage, formatLargeNumbers } from "./utils/formatters.js";

async function fetchCoinsInformation() {
  // Fetch data from coingecko API
  const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd');


  // Await response then log data in the console
  const coinsInfo = await response.json();
  console.log(coinsInfo);
  return coinsInfo;
}

// Generate HTML for only the first 4 coins in the list, then allow search for desired coins to be displayed

async function loadDefaultPage() {
  const coinData = await fetchCoinsInformation();
  let maxCoinsDisplayed = 4;

  // Price change needs formatting and calculation for positive/negative. Will use + for now for all. Some other stats such as market cap and volume also need formatting

  let defaultHTML = '';

  // Slice method to only display first 4 coins onto the page
  coinData.slice(0, maxCoinsDisplayed).forEach((coin, index) => {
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
              <div class="stat-value positive">${formatPriceChangePercentage(coin.price_change_percentage_24h)}%</div>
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


  document.querySelector('.js-coins-grid')
    .innerHTML = defaultHTML;

};

loadDefaultPage();
