import { createContext, useContext } from 'react';

// ----------------------------------------------------------------------

export const SettingsContext = createContext(undefined);

export function useSettingsContext() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error('useSettingsContext: Context must be used inside SettingsProvider');
  }

  return context;
}
