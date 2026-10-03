import { memo } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fPKR } from 'src/utils/currency';
import { colorHex } from 'src/utils/constants';

import { Iconify } from 'src/components/iconify';

import { CART_MAX_QUANTITY } from 'src/store/slices/cart-slice';

import { ProductMedia, QuantitySelector } from '../common';

// ----------------------------------------------------------------------

function CartItemBase({ line, onQuantityChange, onRemove, compact = false }) {
  const { product, quantity, color, subtotal, key } = line;
  const maxQuantity = Math.min(CART_MAX_QUANTITY, product.stock);
  const overStock = quantity > product.stock;

  return (
    <Stack direction="row" spacing={{ xs: 1.5, sm: 2.5 }} sx={{ py: compact ? 1.5 : 2.5 }}>
      <Link component={RouterLink} href={paths.shop.product(product.id)} sx={{ flexShrink: 0 }} tabIndex={-1} aria-hidden>
        <ProductMedia product={product} sx={{ width: compact ? 64 : { xs: 84, sm: 110 }, borderRadius: 1.5 }} />
      </Link>

      <Stack sx={{ minWidth: 0, flexGrow: 1 }} spacing={0.75}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
          <Box sx={{ minWidth: 0 }}>
            <Link component={RouterLink} href={paths.shop.product(product.id)} color="inherit" underline="hover" variant="subtitle2" sx={{ display: 'block' }}>
              {product.name}
            </Link>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {product.fabricType} · {product.suitType} · SKU {product.sku}
            </Typography>
          </Box>
          {onRemove && (
            <Tooltip title="Remove">
              <IconButton size="small" onClick={() => onRemove(key)} aria-label={`Remove ${product.name} from cart`} sx={{ mt: -0.5 }}>
                <Iconify icon="solar:trash-bin-trash-linear" width={20} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>

        {color && (
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: colorHex(color), border: (theme) => `solid 1px ${theme.vars.palette.divider}` }} />
            <Typography variant="caption">{color}</Typography>
          </Stack>
        )}

        <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1} sx={{ pt: 0.5 }}>
          {onQuantityChange ? (
            <QuantitySelector size="small" value={quantity} max={maxQuantity} onChange={(value) => onQuantityChange(key, value)} label={`Quantity for ${product.name}`} />
          ) : (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Qty: {quantity}
            </Typography>
          )}

          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="subtitle1" component="p">
              {fPKR(subtotal)}
            </Typography>
            {quantity > 1 && (
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {fPKR(line.price)} each
              </Typography>
            )}
            {quantity === 1 && line.price < product.price && (
              <Typography variant="caption" component="del" sx={{ color: 'text.disabled' }}>
                {fPKR(product.price)}
              </Typography>
            )}
          </Box>
        </Stack>

        {overStock && (
          <Typography variant="caption" sx={{ color: 'error.main' }} role="alert">
            Only {product.stock} available — please reduce the quantity.
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}

export const CartItem = memo(CartItemBase);
