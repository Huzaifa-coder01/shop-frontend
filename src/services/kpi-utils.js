import dayjs from 'dayjs';

export function percentChange(current, previous) {
  if (!previous) return undefined;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export const createdBetween = (list, from, to, field = 'createdAt') => list.filter((item) => !dayjs(item[field]).isBefore(from) && dayjs(item[field]).isBefore(to));

export function totalGrowth(list, days, field = 'createdAt') {
  const cutoff = dayjs().subtract(days, 'day');
  const before = list.filter((item) => dayjs(item[field]).isBefore(cutoff)).length;
  return percentChange(list.length, before);
}
