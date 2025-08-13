

async function fetchCoinsInformation() {
  const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd');


  const information = await response.json();
  console.log(information);
}

fetchCoinsInformation();