export function formatPrice(price: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price);
}

export function formatDistance(mi: number): string {
  if (mi < 1) return `${Math.round(mi * 10) / 10} mi`;
  return `${Math.round(mi * 10) / 10} mi`;
}
