import dayjs from 'dayjs';

export function getBannerState(banner, now = new Date()) {
  if (!banner.active) return 'Inactive';
  const today = dayjs(now).format('YYYY-MM-DD');
  if (banner.startDate && today < banner.startDate) return 'Scheduled';
  if (banner.endDate && today > banner.endDate) return 'Expired';
  return 'Active';
}

export function pickLiveBanner(banners = [], preferredId) {
  const live = banners.filter((b) => getBannerState(b) === 'Active');
  return live.find((b) => b.id === preferredId) ?? live[0] ?? null;
}
