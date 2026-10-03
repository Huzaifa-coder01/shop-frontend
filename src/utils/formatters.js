import dayjs from 'dayjs';

// ----------------------------------------------------------------------

export const fShopDate = (date) => (date ? dayjs(date).format('DD MMM YYYY') : '—');

export const fShopDateTime = (date) => (date ? dayjs(date).format('DD MMM YYYY, h:mm A') : '—');

export const fInputDate = (date) => (date ? dayjs(date).format('YYYY-MM-DD') : '');

export const fCount = (value) => new Intl.NumberFormat('en-PK').format(Number(value) || 0);

export const slugify = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

export const pluralize = (count, word, plural = `${word}s`) => `${fCount(count)} ${count === 1 ? word : plural}`;

// Normalises a Pakistani mobile number for loose matching (0300-1234567 == +923001234567)
export const normalizePhone = (phone = '') => phone.replace(/\D/g, '').replace(/^92/, '0');
