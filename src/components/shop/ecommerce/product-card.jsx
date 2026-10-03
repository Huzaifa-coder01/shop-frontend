import { memo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

import { useCartActions } from 'src/features/cart/use-cart';
import { isLowStock, getProductBadge } from 'src/features/products/product-utils';

import { WishlistButton } from './wishlist-button';
import { ProductMedia, PriceDisplay } from '../common';

// ----------------------------------------------------------------------

const BADGE_COLORS = {
  Sale: 'error',
  New: 'primary',
  Bestseller: 'secondary',
  'Limited Stock': 'warning',
};

function ProductCardBase({ product, onAddToCart, hideActions = false }) {
  const { add } = useCartActions();
  const href = paths.shop.product(product.id);
  const badge = getProductBadge(product);
  const soldOut = product.stock <= 0;

  const handleAdd = () => (onAddToCart ? onAddToCart(product) : add(product));

  return (
    <Card
      component="article"
      className="media-hover"
      sx={{
        height: 1,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
        boxShadow: 'none',
        bgcolor: 'background.paper',
        border: (theme) => `solid 1px ${theme.vars.palette.divider}`,
        transition: (theme) => theme.transitions.create(['box-shadow', 'transform']),
        '&:hover': { boxShadow: (theme) => theme.customShadows.z12, transform: { md: 'translateY(-2px)' } },
        '&:hover .product-media img, &:hover .product-media svg': { transform: 'scale(1.04)' },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <Link component={RouterLink} href={href} tabIndex={-1} aria-hidden>
          <ProductMedia
            product={product}
            className="product-media"
            sx={{ '& img, & svg': { transition: (theme) => theme.transitions.create('transform', { duration: 600 }) }, ...(soldOut && { opacity: 0.6 }) }}
          />
        </Link>

        {soldOut ? (
          <Chip label="Sold Out" size="small" sx={{ ...chipSx, bgcolor: 'grey.800', color: 'common.white' }} />
        ) : (
          badge && <Chip label={badge} size="small" color={BADGE_COLORS[badge]} sx={chipSx} />
        )}

        <WishlistButton product={product} size="small" sx={{ position: 'absolute', top: 10, right: 10 }} />
      </Box>

      <CardContent sx={{ p: { xs: 1.5, sm: 2 }, pb: { xs: '12px !important', sm: '16px !important' }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="caption" sx={{ color: 'secondary.dark', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }} noWrap>
          {product.fabricType} · {product.suitType}
        </Typography>

        <Link
          component={RouterLink}
          href={href}
          color="inherit"
          underline="none"
          variant="subtitle2"
          sx={{
            mt: 0.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: 44,
            fontSize: { sm: 15 },
            '&:hover': { color: 'primary.main' },
          }}
        >
          {product.name}
        </Link>

        {product.subtitle && (
          <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic' }} noWrap>
            {product.subtitle}
          </Typography>
        )}

        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1, mb: hideActions ? 0 : 1.5 }}>
          <PriceDisplay price={product.price} salePrice={product.salePrice} size="small" />
          {!soldOut && isLowStock(product) && (
            <Typography variant="caption" sx={{ color: 'warning.dark', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>
              {product.stock} left
            </Typography>
          )}
        </Stack>

        {!hideActions && (
          <Button
            fullWidth
            size="small"
            variant={soldOut ? 'outlined' : 'contained'}
            color="primary"
            disabled={soldOut}
            onClick={handleAdd}
            startIcon={<Iconify icon={soldOut ? 'solar:bell-off-linear' : 'solar:bag-4-linear'} width={18} />}
            aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
            sx={{ mt: 'auto', minHeight: 36 }}
          >
            {soldOut ? 'Sold Out' : 'Add to Cart'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

const chipSx = { position: 'absolute', top: 12, left: 12, height: 22, fontSize: 11, fontWeight: 700, borderRadius: 0.75, letterSpacing: '0.04em' };

export const ProductCard = memo(ProductCardBase);
