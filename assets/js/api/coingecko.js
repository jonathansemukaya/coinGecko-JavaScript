export async function fetchCoinsInformation() {
  // Fetch data from coingecko API
  const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd');


  // Await response then log data in the console
  const coinsInfo = await response.json();
  console.log(coinsInfo);
  return coinsInfo;
}
