const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatPrice(dollars) {
  return usd.format(dollars);
}

export function formatCents(cents) {
  return formatPrice(cents / 100);
}
