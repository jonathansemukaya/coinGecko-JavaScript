export function formatPriceChangePercentage(priceChange) {
  if (priceChange < 0) {
    return `-${priceChange.toFixed(2)}`
  } else {
    return `+${priceChange.toFixed(2)}`
  }
}


export function formatLargeNumbers(num) {
  return Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(num);
}