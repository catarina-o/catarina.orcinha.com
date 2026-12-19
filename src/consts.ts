export const SITE_TITLE = 'Catarina Orcinha';
export const SITE_DESCRIPTION =
  'Essays, notes, photographs and projects. Nothing here is finished, so every piece says how grown it is.';

export const NAV = [
  { href: '/essays/', label: 'Essays' },
  { href: '/notes/', label: 'Notes' },
  { href: '/photographs/', label: 'Photographs' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
];

export const STAGES = {
  seedling: { label: 'Seedling', blurb: 'rough and new' },
  budding: { label: 'Budding', blurb: 'taking shape' },
  evergreen: { label: 'Evergreen', blurb: 'tended and mostly done' },
} as const;

export type Stage = keyof typeof STAGES;
