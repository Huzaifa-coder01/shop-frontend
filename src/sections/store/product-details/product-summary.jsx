import { useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Slide from '@mui/material/Slide';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { colorHex } from 'src/utils/constants';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { WishlistButton } from 'src/components/shop/ecommerce';
import { PriceDisplay, QuantitySelector } from 'src/components/shop/common';

import { useCartActions } from 'src/features/cart/use-cart';
import { CART_MAX_QUANTITY } from 'src/store/slices/cart-slice';
import { MOBILE_BOTTOM_NAV_HEIGHT } from 'src/layouts/store/mobile-bottom-nav';
import { isOnSale, getStockLabel } from 'src/features/products/product-utils';

const PERKS = [
  { icon: 'solar:delivery-bold-duotone', text: 'Nationwide delivery in 3–5 working days' },
  { icon: 'solar:hand-money-bold-duotone', text: 'Cash on Delivery available' },
  { icon: 'solar:restart-bold-duotone', text: 'Easy exchange within 7 days (unused fabric)' },
];

export function ProductSummary({ product, reviewCount, onShowReviews }) {
  const router = useRouter();
  const { add } = useCartActions();
  const [color, setColor] = useState(product.color ?? product.colors?.[0]);
  const [quantity, setQuantity] = useState(1);
  const stock = getStockLabel(product);
  const soldOut = product.stock <= 0;
  const maxQuantity = Math.max(1, Math.min(CART_MAX_QUANTITY, product.stock));

  const actionsRef = useRef(null);
  const [actionsVisible, setActionsVisible] = useState(true);
  useEffect(() => {
    const node = actionsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setActionsVisible(entry.isIntersecting || entry.boundingClientRect.top > 0));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleAdd = () => add(product, { quantity, color });
  const handleBuyNow = () => {
    add(product, { quantity, color, silent: true });
    router.push(paths.shop.checkout);
  };

  return (
    <Stack spacing={2.5}>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {isOnSale(product) && <Label color="error">Sale</Label>}
        {product.newArrival && <Label color="primary">New Arrival</Label>}
        {product.bestseller && <Label color="secondary">Bestseller</Label>}
        <Label variant="outlined" startIcon={<Iconify icon={product.season === 'Summer' ? 'solar:sun-2-bold' : 'solar:snowflake-bold'} />}>
          {product.season}
        </Label>
      </Stack>

      <Box>
        <Typography variant="h3" component="h1">
          {product.name}
        </Typography>
        {product.subtitle && (
          <Typography variant="subtitle1" sx={{ color: 'secondary.dark', fontStyle: 'italic', fontWeight: 500 }}>
            {product.subtitle}
          </Typography>
        )}
      </Box>

      <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap" useFlexGap divider={<Divider orientation="vertical" flexItem />}>
        <Stack direction="row" alignItems="center" spacing={0.75}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" aria-label={`Rated ${product.rating} out of 5`} />
          <Link component="button" variant="body2" onClick={onShowReviews} color="text.secondary">
            {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
          </Link>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          SKU: {product.sku}
        </Typography>
        <Label color={stock.color} startIcon={<Iconify icon={soldOut ? 'solar:close-circle-bold' : 'solar:check-circle-bold'} />}>
          {stock.label}
        </Label>
      </Stack>

      <PriceDisplay price={product.price} salePrice={product.salePrice} size="large" showPercent />

      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        {product.shortDescription}
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {[
          { label: 'Fabric', value: product.fabricType },
          { label: 'Suit', value: product.suitType },
          { label: 'Season', value: product.season },
        ].map((item) => (
          <Chip key={item.label} variant="outlined" label={`${item.label}: ${item.value}`} />
        ))}
      </Stack>

      <Divider sx={{ borderStyle: 'dashed' }} />

      {!!product.colors?.length && (
        <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
          <Typography component="legend" variant="subtitle2" sx={{ mb: 1 }}>
            Colour:{' '}
            <Box component="span" sx={{ fontWeight: 400, color: 'text.secondary' }}>
              {color}
            </Box>
          </Typography>
          <Stack direction="row" spacing={1.25} role="radiogroup" aria-label="Colour">
            {product.colors.map((option) => (
              <Tooltip key={option} title={option}>
                <ButtonBase
                  role="radio"
                  aria-checked={option === color}
                  aria-label={option}
                  onClick={() => setColor(option)}
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    bgcolor: colorHex(option),
                    border: (theme) => `solid 1px ${theme.vars.palette.divider}`,
                    outline: option === color ? '2px solid' : 'none',
                    outlineColor: 'primary.main',
                    outlineOffset: 3,
                    '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'secondary.main' },
                  }}
                />
              </Tooltip>
            ))}
          </Stack>
        </Box>
      )}

      <Stack direction="row" alignItems="center" spacing={2}>
        <Typography variant="subtitle2">Quantity</Typography>
        <QuantitySelector value={quantity} max={maxQuantity} onChange={setQuantity} disabled={soldOut} />
        {!soldOut && product.stock <= 10 && (
          <Typography variant="caption" sx={{ color: 'warning.dark' }}>
            Only {product.stock} available
          </Typography>
        )}
      </Stack>

      <Stack ref={actionsRef} direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        <Button
          fullWidth
          size="large"
          variant="outlined"
          color="primary"
          disabled={soldOut}
          onClick={handleAdd}
          startIcon={<Iconify icon="solar:bag-4-bold" />}
          sx={{ height: 52 }}
        >
          {soldOut ? 'Sold Out' : 'Add to Cart'}
        </Button>
        <Button fullWidth size="large" variant="contained" color="primary" disabled={soldOut} onClick={handleBuyNow} sx={{ height: 52 }}>
          Buy Now
        </Button>
        <WishlistButton
          product={product}
          sx={{ width: 52, height: 52, flexShrink: 0, alignSelf: { xs: 'center', sm: 'auto' }, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}
        />
      </Stack>

      <Slide direction="up" in={!actionsVisible && !soldOut} mountOnEnter unmountOnExit>
        <Paper
          elevation={12}
          sx={{
            position: 'fixed',
            left: 0,
            right: 0,
            bottom: MOBILE_BOTTOM_NAV_HEIGHT,
            zIndex: (theme) => theme.zIndex.appBar - 1,
            display: { xs: 'flex', md: 'none' },
            alignItems: 'center',
            gap: 1.5,
            px: 2,
            py: 1.25,
            borderRadius: 0,
            borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}`,
          }}
        >
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography variant="caption" noWrap component="p" sx={{ color: 'text.secondary' }}>
              {product.name}
            </Typography>
            <PriceDisplay price={product.price} salePrice={product.salePrice} size="small" />
          </Box>
          <Button variant="contained" color="primary" onClick={handleAdd} startIcon={<Iconify icon="solar:bag-4-bold" />} sx={{ flexShrink: 0 }}>
            Add to Cart
          </Button>
        </Paper>
      </Slide>

      <Stack spacing={1.25} sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
        {PERKS.map((perk) => (
          <Stack key={perk.text} direction="row" spacing={1.5} alignItems="center">
            <Iconify icon={perk.icon} width={22} sx={{ color: 'primary.main' }} />
            <Typography variant="body2">{perk.text}</Typography>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}
