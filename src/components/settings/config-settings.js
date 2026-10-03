import { defaultFont } from 'src/theme/core/typography';

// ----------------------------------------------------------------------

// Renamed so settings saved by the old template (blue preset) don't override the brand theme
export const STORAGE_KEY = 'nich-app-settings';

export const defaultSettings = {
  colorScheme: 'light',       // 'light' | 'dark'
  direction: 'ltr',           // 'rtl' | 'ltr'
  contrast: 'default',
  navLayout: 'vertical',      // 'vertical' | 'horizontal' | 'mini'
  primaryColor: 'burgundy', // 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red' | 'burgundy'
  navColor: 'integrate',
  compactLayout: true,
  fontFamily: defaultFont,    // 'Public Sans', 'Inter', 'DM Sans', 'Nunito Sans' 
};
