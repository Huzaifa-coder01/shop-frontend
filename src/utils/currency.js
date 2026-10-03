// ----------------------------------------------------------------------
// PKR formatting. Always use these helpers so prices look identical everywhere.
// ----------------------------------------------------------------------

const pkrFormatter = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 });

export function fPKR(value) {
  const amount = Number(value);
  if (value == null || Number.isNaN(amount)) return '';
  return `PKR ${pkrFormatter.format(Math.round(amount))}`;
}

export function fPKRCompact(value) {
  const amount = Number(value) || 0;
  if (amount >= 1_000_000) return `PKR ${(amount / 1_000_000).toFixed(amount >= 10_000_000 ? 0 : 2)}M`;
  if (amount >= 1_000) return `PKR ${(amount / 1_000).toFixed(amount >= 100_000 ? 0 : 1)}K`;
  return fPKR(amount);
}

export function discountPercent(price, salePrice) {
  if (!salePrice || !price || salePrice >= price) return 0;
  return Math.round(((price - salePrice) / price) * 100);
}
