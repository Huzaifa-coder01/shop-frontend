import { defaultFont } from 'src/theme/core/typography';

// Renamed whenever the brand theme changes, so settings saved under the old palette don't override it
export const STORAGE_KEY = 'nich-app-settings-v2';

export const defaultSettings = {
  colorScheme: 'light',
  direction: 'ltr',
  contrast: 'default',
  navLayout: 'vertical',
  primaryColor: 'default',
  navColor: 'integrate',
  compactLayout: true,
  fontFamily: defaultFont,
};
