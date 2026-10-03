import { useMemo, useCallback } from 'react';

import { useLocalStorage } from 'src/hooks/use-local-storage';

import { CheckoutContext } from './checkout-context';

const STORAGE_KEY = 'app-checkout';

const TOTAL_STEPS = 3;

const initialState = {
  activeStep: 0,
  items: [],
  discount: 0,
  shipping: 0,
  billing: null,
};

export function CheckoutProvider({ children }) {
  const { state, setState, setField } = useLocalStorage(STORAGE_KEY, initialState);

  const onAddToCart = useCallback(
    (newProduct) => {
      const inCart = state.items.some((item) => item.id === newProduct.id);

      const updatedItems = inCart
        ? state.items.map((item) =>
            item.id === newProduct.id
              ? {
                  ...item,
                  colors: Array.from(new Set([...item.colors, ...newProduct.colors])),
                  quantity: item.quantity + newProduct.quantity,
                }
              : item
          )
        : [...state.items, newProduct];

      setField('items', updatedItems);
    },
    [setField, state.items]
  );

  const onDeleteCart = useCallback(
    (itemId) => {
      setField(
        'items',
        state.items.filter((item) => item.id !== itemId)
      );
    },
    [setField, state.items]
  );

  const onIncreaseQuantity = useCallback(
    (itemId) => {
      setField(
        'items',
        state.items.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    },
    [setField, state.items]
  );

  const onDecreaseQuantity = useCallback(
    (itemId) => {
      setField(
        'items',
        state.items.map((item) =>
          item.id === itemId && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    },
    [setField, state.items]
  );

  const onApplyDiscount = useCallback(
    (discount) => {
      setField('discount', discount);
    },
    [setField]
  );

  const onApplyShipping = useCallback(
    (shipping) => {
      setField('shipping', shipping);
    },
    [setField]
  );

  const onCreateBilling = useCallback(
    (address) => {
      setField('billing', address);
      setField('activeStep', state.activeStep + 1);
    },
    [setField, state.activeStep]
  );

  const onBackStep = useCallback(() => {
    setField('activeStep', state.activeStep - 1);
  }, [setField, state.activeStep]);

  const onNextStep = useCallback(() => {
    setField('activeStep', state.activeStep + 1);
  }, [setField, state.activeStep]);

  const onGotoStep = useCallback(
    (step) => {
      setField('activeStep', step);
    },
    [setField]
  );

  const initialStep = useCallback(() => {
    setField('activeStep', 0);
  }, [setField]);

  const onReset = useCallback(() => {
    setState({ items: [], discount: 0, shipping: 0, billing: null });
  }, [setState]);

  const totalItems = useMemo(
    () => state.items.reduce((total, item) => total + item.quantity, 0),
    [state.items]
  );

  const subtotal = useMemo(
    () => state.items.reduce((total, item) => total + item.quantity * item.price, 0),
    [state.items]
  );

  const total = useMemo(
    () => subtotal - state.discount + state.shipping,
    [state.discount, state.shipping, subtotal]
  );

  const memoizedValue = useMemo(
    () => ({
      items: state.items,
      billing: state.billing,
      discount: state.discount,
      shipping: state.shipping,
      activeStep: state.activeStep,
      completed: state.activeStep === TOTAL_STEPS,
      totalItems,
      subtotal,
      total,
      onAddToCart,
      onDeleteCart,
      onIncreaseQuantity,
      onDecreaseQuantity,
      onApplyDiscount,
      onApplyShipping,
      onCreateBilling,
      onBackStep,
      onNextStep,
      onGotoStep,
      initialStep,
      onReset,
    }),
    [
      state.items,
      state.billing,
      state.discount,
      state.shipping,
      state.activeStep,
      totalItems,
      subtotal,
      total,
      onAddToCart,
      onDeleteCart,
      onIncreaseQuantity,
      onDecreaseQuantity,
      onApplyDiscount,
      onApplyShipping,
      onCreateBilling,
      onBackStep,
      onNextStep,
      onGotoStep,
      initialStep,
      onReset,
    ]
  );

  return <CheckoutContext.Provider value={memoizedValue}>{children}</CheckoutContext.Provider>;
}
