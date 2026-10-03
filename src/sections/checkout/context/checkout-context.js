import { createContext, useContext } from 'react';

// ----------------------------------------------------------------------

export const CheckoutContext = createContext(undefined);

export function useCheckoutContext() {
  const context = useContext(CheckoutContext);

  if (!context) {
    throw new Error('useCheckoutContext: Context must be used inside CheckoutProvider');
  }

  return context;
}
