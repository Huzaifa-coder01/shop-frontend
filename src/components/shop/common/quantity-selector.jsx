import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

export function QuantitySelector({ value, onChange, min = 1, max = 10, size = 'medium', label = 'Quantity', disabled, sx }) {
  const small = size === 'small';

  return (
    <Stack
      direction="row"
      alignItems="center"
      role="group"
      aria-label={label}
      sx={{
        width: 'fit-content',
        borderRadius: 1,
        border: (theme) => `solid 1px ${theme.vars.palette.grey[300]}`,
        '& .MuiIconButton-root': { width: small ? 36 : 44, height: small ? 36 : 44 },
        bgcolor: 'background.paper',
        ...sx,
      }}
    >
      <IconButton size="small" aria-label="Decrease quantity" disabled={disabled || value <= min} onClick={() => onChange(value - 1)} sx={{ borderRadius: 1 }}>
        <Iconify icon="eva:minus-fill" width={small ? 14 : 18} />
      </IconButton>

      <Typography component="output" aria-live="polite" variant="subtitle2" sx={{ minWidth: small ? 24 : 32, textAlign: 'center' }}>
        {value}
      </Typography>

      <IconButton size="small" aria-label="Increase quantity" disabled={disabled || value >= max} onClick={() => onChange(value + 1)} sx={{ borderRadius: 1 }}>
        <Iconify icon="eva:plus-fill" width={small ? 14 : 18} />
      </IconButton>
    </Stack>
  );
}
