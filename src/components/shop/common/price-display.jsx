import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { fPKR, discountPercent } from 'src/utils/currency';

import { VisuallyHidden } from './visually-hidden';

// ----------------------------------------------------------------------

const SIZES = {
  small: { price: 'subtitle2', old: 'caption' },
  medium: { price: 'subtitle1', old: 'body2' },
  large: { price: 'h5', old: 'body1' },
};

export function PriceDisplay({ price, salePrice, size = 'medium', showPercent = false, sx }) {
  const onSale = Boolean(salePrice && salePrice < price);
  const variant = SIZES[size] ?? SIZES.medium;

  return (
    <Stack direction="row" alignItems="baseline" flexWrap="wrap" columnGap={1} sx={{ position: 'relative', ...sx }}>
      <Typography variant={variant.price} component="span" sx={{ color: onSale ? 'error.dark' : 'text.primary', fontWeight: 700 }}>
        <VisuallyHidden>{onSale ? 'Sale price ' : 'Price '}</VisuallyHidden>
        {fPKR(onSale ? salePrice : price)}
      </Typography>

      {onSale && (
        <Typography variant={variant.old} component="del" sx={{ color: 'text.disabled' }}>
          <VisuallyHidden>Original price </VisuallyHidden>
          {fPKR(price)}
        </Typography>
      )}

      {onSale && showPercent && (
        <Typography variant="caption" sx={{ color: 'error.main', fontWeight: 700 }}>
          Save {discountPercent(price, salePrice)}%
        </Typography>
      )}
    </Stack>
  );
}
