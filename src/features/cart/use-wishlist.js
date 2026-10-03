import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { toast } from 'src/components/snackbar';

import { toggleWishlist, selectWishlistIds } from 'src/store/slices/wishlist-slice';

// ----------------------------------------------------------------------

export function useWishlist() {
  const dispatch = useDispatch();
  const ids = useSelector(selectWishlistIds);

  // Reads current state inside a thunk so the callback identity stays stable
  const toggle = useCallback(
    (product) =>
      dispatch((innerDispatch, getState) => {
        const adding = !selectWishlistIds(getState()).includes(String(product.id));
        innerDispatch(toggleWishlist(product.id));
        toast[adding ? 'success' : 'info'](adding ? 'Saved to wishlist' : 'Removed from wishlist', { description: product.name });
      }),
    [dispatch]
  );

  const has = useCallback((productId) => ids.includes(String(productId)), [ids]);

  return { ids, count: ids.length, toggle, has };
}
