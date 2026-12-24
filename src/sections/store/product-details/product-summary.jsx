import { useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Slide from '@mui/material/Slide';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import Tooltip from '@mui/material/Tooltip';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { WishlistButton } from 'src/components/shop/ecommerce';
import { Swatch, PriceDisplay, QuantitySelector } from 'src/components/shop/common';

import { useCartActions } from 'src/features/cart/use-cart';
import { useGetSettingsQuery } from 'src/store/Reducer/shop-api';
import { CART_MAX_QUANTITY } from 'src/store/slices/cart-slice';
import { MOBILE_BOTTOM_NAV_HEIGHT } from 'src/layouts/store/mobile-bottom-nav';
import { isOnSale, getStockLabel } from 'src/features/products/product-utils';

const PERKS = [
  { icon: 'solar:delivery-linear', text: 'Nationwide delivery in 3–5 working days' },
  { icon: 'solar:hand-money-linear', text: 'Cash on Delivery available' },
  { icon: 'solar:restart-linear', text: 'Easy exchange within 7 days (unused fabric)' },
];

// "Shirt: 2.5 meters printed Lawn" → what the buyer has to work with, piece by piece
function PieceTable({ pieces = [] }) {
  if (!pieces.length) return null;
  return (
    <Box component="dl" sx={{ m: 0, borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
      {pieces.map((piece) => {
        const [name, ...rest] = piece.split(':');
        const detail = rest.join(':').trim();
        return (
          <Stack key={piece} direction="row" spacing={2} sx={{ py: 1.25, borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
            <Typography component="dt" variant="body2" sx={{ width: 84, flexShrink: 0, color: 'text.secondary' }}>
              {detail ? name : 'Includes'}
            </Typography>
            <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 500 }}>
              {detail || name}
            </Typography>
          </Stack>
        );
      })}
    </Box>
  );
}

export function ProductSummary({ product, reviewCount, onShowReviews }) {
  const router = useRouter();
  const { add } = useCartActions();
  const { data: settings } = useGetSettingsQuery();
  const whatsapp = settings?.store?.whatsapp?.replace(/\D/g, '');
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
    // The tall bottom margin counts everything below the screen as visible, so only scrolling past the
    // buttons hides them, even when the page jumps straight over them
    const observer = new IntersectionObserver(([entry]) => setActionsVisible(entry.isIntersecting), { rootMargin: '0px 0px 9999px 0px' });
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
        {product.bestseller && <Label>Bestseller</Label>}
        <Label startIcon={<Iconify icon={product.season === 'Summer' ? 'solar:sun-2-bold' : 'solar:snowflake-bold'} />}>{product.season}</Label>
      </Stack>

      <Box>
        <Typography variant="h2" component="h1" sx={{ textWrap: 'balance', fontSize: { md: 36, lg: 40 } }}>
          {product.name}
        </Typography>
        {product.subtitle && (
          <Typography variant="body1" sx={{ mt: 0.5, color: 'text.secondary' }}>
            {product.subtitle}
          </Typography>
        )}
      </Box>

      <Stack direction="row" alignItems="center" columnGap={2} rowGap={1} flexWrap="wrap">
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

      <PieceTable pieces={product.whatsIncluded} />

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
                    p: 0.5,
                    borderRadius: 1,
                    outline: '2px solid',
                    outlineColor: option === color ? 'primary.main' : 'transparent',
                    '&.Mui-focusVisible': { outlineColor: 'info.main' },
                  }}
                >
                  <Swatch color={option} size={40} />
                </ButtonBase>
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
          variant="contained"
          color="primary"
          disabled={soldOut}
          onClick={handleAdd}
          startIcon={<Iconify icon="solar:bag-4-linear" />}
          sx={{ height: 52 }}
        >
          {soldOut ? 'Sold Out' : 'Add to Cart'}
        </Button>
        <Button fullWidth size="large" variant="outlined" disabled={soldOut} onClick={handleBuyNow} sx={{ height: 52 }}>
          Buy Now
        </Button>
        <WishlistButton
          product={product}
          sx={{
            width: 52,
            height: 52,
            flexShrink: 0,
            borderRadius: 1,
            display: { xs: 'none', sm: 'inline-flex' },
            border: (theme) => `solid 1px ${theme.vars.palette.grey[400]}`,
          }}
        />
      </Stack>

      <Slide direction="up" in={!actionsVisible && !soldOut} mountOnEnter unmountOnExit>
        <Paper
          elevation={0}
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
          <Button variant="contained" color="primary" onClick={handleAdd} sx={{ height: 44, flexShrink: 0 }}>
            Add to Cart
          </Button>
        </Paper>
      </Slide>

      <Stack spacing={1.25} sx={{ pt: 1 }}>
        {PERKS.map((perk) => (
          <Stack key={perk.text} direction="row" spacing={1.5} alignItems="center">
            <Iconify icon={perk.icon} width={22} sx={{ flexShrink: 0, color: 'primary.main' }} />
            <Typography variant="body2">{perk.text}</Typography>
          </Stack>
        ))}
        {whatsapp && (
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Iconify icon="ri:whatsapp-line" width={22} sx={{ flexShrink: 0, color: 'primary.main' }} />
            <Link
              variant="body2"
              color="inherit"
              underline="always"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Assalam o Alaikum! I have a question about ${product.name} (${product.sku}).`)}`}
            >
              Ask about this suit on WhatsApp
            </Link>
          </Stack>
        )}
      </Stack>
    </Stack>
  );
}
