import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { STATUS_ICONS, STATUS_COLORS } from 'src/utils/constants';

// ----------------------------------------------------------------------
// Status is conveyed by text + icon + colour (never colour alone).
// ----------------------------------------------------------------------

export function StatusChip({ status, color, variant = 'soft', sx }) {
  if (!status) return null;
  const icon = STATUS_ICONS[status];

  return (
    <Label
      variant={variant}
      color={color ?? STATUS_COLORS[status] ?? 'default'}
      startIcon={icon ? <Iconify icon={icon} /> : null}
      sx={{ whiteSpace: 'nowrap', textTransform: 'none', ...sx }}
    >
      {status}
    </Label>
  );
}
