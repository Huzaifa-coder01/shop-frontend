import { memo } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { colorHex } from 'src/utils/constants';
import { discountPercent } from 'src/utils/currency';

import { Iconify } from 'src/components/iconify';

import { useCartActions } from 'src/features/cart/use-cart';
import { isLowStock, getProductBadge } from 'src/features/products/product-utils';

import { WishlistButton } from './wishlist-button';
import { ProductMedia, PriceDisplay } from '../common';

// Mouse users get a full button on hover; touch screens, which can't hover, get a compact one that is always there
const CAN_HOVER = '@media (hover: hover)';

function ProductCardBase({ product, onAddToCart, hideActions = false }) {
  const { add } = useCartActions();
  const href = paths.shop.product(product.id);
  const badge = getProductBadge(product);
  const onSale = badge === 'Sale';
  const soldOut = product.stock <= 0;
  const addLabel = `Add ${product.name} to cart`;

  const handleAdd = () => (onAddToCart ? onAddToCart(product) : add(product));

  return (
    <Box
      component="article"
      className="media-hover"
      sx={{
        height: 1,
        display: 'flex',
        flexDirection: 'column',
        [CAN_HOVER]: {
          '& .quick-add': { opacity: 0, transform: 'translateY(6px)' },
          '&:hover .quick-add, &:focus-within .quick-add': { opacity: 1, transform: 'none' },
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <Link component={RouterLink} href={href} tabIndex={-1} aria-hidden sx={{ display: 'block' }}>
          <ProductMedia product={product} sx={{ borderRadius: 1, ...(soldOut && { opacity: 0.55 }) }} />
        </Link>

        {(soldOut || badge) && (
          <Box
            component="span"
            sx={{
              top: 10,
              left: 10,
              px: 1,
              py: 0.375,
              fontSize: 12,
              fontWeight: 600,
              lineHeight: 1.4,
              borderRadius: 0.5,
              position: 'absolute',
              color: onSale ? 'error.contrastText' : 'grey.900',
              bgcolor: onSale ? 'error.main' : 'common.white',
            }}
          >
            {(soldOut && 'Sold out') || (onSale && `−${discountPercent(product.price, product.salePrice)}%`) || badge}
          </Box>
        )}

        <WishlistButton product={product} size="small" sx={{ position: 'absolute', top: 8, right: 8, width: 36, height: 36 }} />

        {!hideActions && !soldOut && (
          <>
            <Button
              fullWidth
              variant="contained"
              color="primary"
              className="quick-add"
              onClick={handleAdd}
              aria-label={addLabel}
              sx={{
                left: 10,
                right: 10,
                bottom: 10,
                height: 42,
                width: 'auto',
                display: 'none',
                position: 'absolute',
                transition: (theme) => theme.transitions.create(['opacity', 'transform', 'background-color'], { duration: 180 }),
                [CAN_HOVER]: { display: 'inline-flex' },
              }}
            >
              Add to cart
            </Button>

            <IconButton
              onClick={handleAdd}
              aria-label={addLabel}
              sx={{
                right: 8,
                bottom: 8,
                width: 40,
                height: 40,
                position: 'absolute',
                color: 'grey.900',
                bgcolor: 'common.white',
                '&:hover': { bgcolor: 'common.white' },
                [CAN_HOVER]: { display: 'none' },
              }}
            >
              <Iconify icon="solar:bag-4-linear" width={20} />
            </IconButton>
          </>
        )}
      </Box>

      <Box sx={{ pt: 1.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Link
          component={RouterLink}
          href={href}
          color="inherit"
          underline="none"
          sx={{
            typography: 'body2',
            fontWeight: 500,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            fontSize: { sm: 15 },
            '&:hover': { textDecoration: 'underline', textUnderlineOffset: 3 },
          }}
        >
          {product.name}
        </Link>

        <Typography variant="body2" sx={{ mt: 0.25, fontSize: 13, color: 'text.secondary' }} noWrap>
          {product.fabricType}, {product.suitType?.toLowerCase()}
        </Typography>

        <PriceDisplay price={product.price} salePrice={product.salePrice} size="small" sx={{ mt: 0.75 }} />

        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1, minHeight: 18 }}>
          <Stack direction="row" spacing={0.5} role="img" aria-label={`Colours: ${(product.colors ?? []).join(', ')}`}>
            {(product.colors ?? []).slice(0, 5).map((color) => (
              <Box key={color} sx={{ width: 14, height: 14, borderRadius: 0.5, bgcolor: colorHex(color), border: '1px solid rgba(21, 27, 24, 0.16)' }} />
            ))}
          </Stack>
          {!soldOut && isLowStock(product) && (
            <Typography variant="caption" sx={{ color: 'warning.dark', fontWeight: 600 }}>
              Only {product.stock} left
            </Typography>
          )}
        </Stack>
      </Box>
    </Box>
  );
}

export const ProductCard = memo(ProductCardBase);
