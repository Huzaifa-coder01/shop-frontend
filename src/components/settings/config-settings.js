import { defaultFont } from 'src/theme/core/typography';

// Renamed so settings saved by the old template (blue preset) don't override the brand theme
export const STORAGE_KEY = 'nich-app-settings';

export const defaultSettings = {
  colorScheme: 'light',
  direction: 'ltr',
  contrast: 'default',
  navLayout: 'vertical',
  primaryColor: 'burgundy',
  navColor: 'integrate',
  compactLayout: true,
  fontFamily: defaultFont,
};
