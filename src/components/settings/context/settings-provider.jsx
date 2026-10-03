import { useMemo, useCallback } from 'react';

import { useBoolean } from 'src/hooks/use-boolean';
import { useLocalStorage } from 'src/hooks/use-local-storage';

import { STORAGE_KEY } from '../config-settings';
import { SettingsContext } from './settings-context';

// ----------------------------------------------------------------------

export function SettingsProvider({ children, settings }) {
  const { state, setField, canReset, resetState } = useLocalStorage(STORAGE_KEY, settings);

  const drawer = useBoolean();

  const onUpdateField = useCallback(
    (name, updateValue) => {
      setField(name, updateValue);
    },
    [setField]
  );

  const onReset = useCallback(() => {
    resetState();
  }, [resetState]);

  const memoizedValue = useMemo(
    () => ({
      ...state,
      canReset,
      onReset,
      onUpdateField,
      openDrawer: drawer.value,
      onCloseDrawer: drawer.onFalse,
      onToggleDrawer: drawer.onToggle,
    }),
    [state, canReset, onReset, onUpdateField, drawer.value, drawer.onFalse, drawer.onToggle]
  );

  return <SettingsContext.Provider value={memoizedValue}>{children}</SettingsContext.Provider>;
}
