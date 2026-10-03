import dayjs from 'dayjs';

// ----------------------------------------------------------------------
// Helpers for AppKpiCard trend chips (`percent`).

/** Period-over-period change, one decimal. `undefined` hides the chip. */
export function percentChange(current, previous) {
  if (!previous) return undefined;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

/** Items created inside [from, to) */
export const createdBetween = (list, from, to, field = 'createdAt') => list.filter((item) => !dayjs(item[field]).isBefore(from) && dayjs(item[field]).isBefore(to));

/** Growth of a running total: size now vs size `days` ago */
export function totalGrowth(list, days, field = 'createdAt') {
  const cutoff = dayjs().subtract(days, 'day');
  const before = list.filter((item) => dayjs(item[field]).isBefore(cutoff)).length;
  return percentChange(list.length, before);
}
