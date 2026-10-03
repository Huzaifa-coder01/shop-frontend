import { memo } from 'react';
import { useSelector } from 'react-redux';

import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';

import { Iconify } from 'src/components/iconify';

import { useWishlist } from 'src/features/cart/use-wishlist';
import { selectIsWishlisted } from 'src/store/slices/wishlist-slice';

// ----------------------------------------------------------------------

function WishlistButtonBase({ product, size = 'medium', sx }) {
  const { toggle } = useWishlist();
  const active = useSelector(selectIsWishlisted(product.id));
  const label = active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`;

  return (
    <Tooltip title={active ? 'Remove from wishlist' : 'Add to wishlist'}>
      <IconButton
        size={size}
        aria-label={label}
        aria-pressed={active}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          toggle(product);
        }}
        sx={{
          color: active ? 'primary.main' : 'text.primary',
          bgcolor: 'background.paper',
          boxShadow: (theme) => theme.customShadows.z4,
          '&:hover': { bgcolor: 'background.paper', color: 'primary.main' },
          ...sx,
        }}
      >
        <Iconify icon={active ? 'solar:heart-bold' : 'solar:heart-linear'} width={size === 'small' ? 18 : 22} />
      </IconButton>
    </Tooltip>
  );
}

export const WishlistButton = memo(WishlistButtonBase);
