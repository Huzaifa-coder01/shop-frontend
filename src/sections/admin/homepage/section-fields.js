import { PRODUCT_RAIL_SOURCES } from 'src/features/homepage/section-types';

// ----------------------------------------------------------------------
// Editable fields per CMS section type.
// kind: text | multiline | lines | link | select | switch | number | image | badges
// `options` may be a key resolved at runtime ('collections' | 'banners').
// ----------------------------------------------------------------------

const heading = [
  { name: 'heading', label: 'Heading', required: true },
  { name: 'subheading', label: 'Subheading', kind: 'multiline' },
];

export const SECTION_FIELDS = {
  announcement: [{ name: 'messages', label: 'Messages', kind: 'lines', required: true, helperText: 'One message per line. On mobile they rotate automatically.' }],
  hero: [
    { name: 'eyebrow', label: 'Small heading', helperText: 'e.g. New Season · 2026' },
    { name: 'headline', label: 'Headline', required: true },
    { name: 'subtext', label: 'Supporting text', kind: 'multiline' },
    { name: 'ctaText', label: 'Main button text', required: true, half: true },
    { name: 'ctaLink', label: 'Main button link', kind: 'link', half: true },
    { name: 'secondaryCtaText', label: 'Second button text', half: true },
    { name: 'secondaryCtaLink', label: 'Second button link', kind: 'link', half: true },
    { name: 'image', label: 'Hero image', kind: 'image', helperText: 'Portrait photo, at least 1000px tall. Leave empty for the fabric artwork.' },
  ],
  categories: heading,
  collection: [
    ...heading,
    { name: 'collectionId', label: 'Collection', kind: 'select', options: 'collections', required: true, half: true },
    { name: 'ctaLink', label: '“Shop all” link', kind: 'link', half: true },
    { name: 'reverse', label: 'Show image on the right', kind: 'switch' },
  ],
  season: [
    ...heading,
    { name: 'collectionId', label: 'Collection', kind: 'select', options: 'collections', required: true, half: true },
    { name: 'ctaLink', label: 'Button link', kind: 'link', half: true },
  ],
  products: [
    ...heading,
    { name: 'source', label: 'Products to show', kind: 'select', options: PRODUCT_RAIL_SOURCES, required: true, half: true },
    { name: 'limit', label: 'How many', kind: 'number', min: 2, max: 12, half: true },
    { name: 'ctaLink', label: '“View all” link', kind: 'link' },
  ],
  promo: [
    {
      name: 'bannerId',
      label: 'Banner to show',
      kind: 'select',
      options: 'banners',
      required: true,
      helperText: 'If this banner is inactive or out of date, the next live banner is shown.',
    },
  ],
  trust: [{ name: 'badges', label: 'Badges', kind: 'badges' }],
  newsletter: [...heading, { name: 'buttonText', label: 'Button text', required: true }],
  footer: [
    { name: 'about', label: 'About text', kind: 'multiline', required: true },
    { name: 'copyright', label: 'Copyright line', required: true },
  ],
};

/** One-line summary shown on the section card */
export function summarizeSection(section, { collections = [], banners = [] } = {}) {
  const c = section.content ?? {};
  switch (section.type) {
    case 'announcement':
      return (c.messages ?? []).join(' · ');
    case 'hero':
      return `“${c.headline}” · ${c.ctaText}`;
    case 'collection':
    case 'season':
      return `${c.heading} · ${collections.find((x) => x.id === c.collectionId)?.name ?? 'No collection selected'}`;
    case 'products':
      return `${c.heading} · ${PRODUCT_RAIL_SOURCES.find((s) => s.value === c.source)?.label ?? c.source} (${c.limit})`;
    case 'promo':
      return banners.find((b) => b.id === c.bannerId)?.title ?? 'No banner selected';
    case 'trust':
      return (c.badges ?? []).map((b) => b.title).join(' · ');
    case 'footer':
      return c.about;
    default:
      return c.heading ?? '';
  }
}
