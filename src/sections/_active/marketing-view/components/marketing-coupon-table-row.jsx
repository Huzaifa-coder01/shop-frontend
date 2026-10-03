import PropTypes from 'prop-types';
import { memo } from 'react';

import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { fCurrency, fNumber } from 'src/utils/format-number';
import { fDisplayDate } from 'src/utils/format-time';

import { COUPON_STATUS_COLOR } from '../marketing-config';

// ----------------------------------------------------------------------

function formatDiscount(row) {
  if (row.discountType === 'Percentage') return `${row.discountValue}% off`;
  if (row.discountType === 'Fixed Amount') return `${fCurrency(row.discountValue)} off`;
  return 'Service fee waived';
}

export const MarketingCouponTableRow = memo(({ row, serialNumber, onEditRow, onToggleRow, onDeleteRow }) => {
  const usagePercent = row.usageLimitTotal ? Math.min((row.usedCount / row.usageLimitTotal) * 100, 100) : 0;
  const isDisabled = row.status === 'Disabled';

  const handleCopyCode = () => {
    navigator.clipboard.writeText(row.code);
    toast.success(`${row.code} copied to clipboard`);
  };

  const actions = [
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit coupon', onClick: onEditRow },
    {
      key: 'toggle',
      icon: isDisabled ? 'solar:play-bold' : 'solar:forbidden-circle-bold',
      tooltip: isDisabled ? 'Re-enable coupon' : 'Disable coupon',
      color: isDisabled ? 'success' : 'warning',
      onClick: onToggleRow,
      hidden: row.status === 'Expired',
    },
    { key: 'delete', icon: 'solar:trash-bin-trash-bold', tooltip: 'Delete coupon', color: 'error', onClick: onDeleteRow },
  ];

  return (
    <TableRow hover tabIndex={-1}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Stack sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" sx={{ fontFamily: 'monospace' }}>
              {row.code}
            </Typography>
            <Tooltip title={row.description} placement="top" arrow>
              <Typography variant="caption" sx={{ color: 'text.secondary', maxWidth: 200 }} noWrap>
                {row.description}
              </Typography>
            </Tooltip>
          </Stack>
          <Tooltip title="Copy code">
            <IconButton size="small" onClick={handleCopyCode}>
              <Iconify icon="solar:copy-bold" width={16} />
            </IconButton>
          </Tooltip>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{formatDiscount(row)}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {row.minOrderValue > 0 ? `Min ${fCurrency(row.minOrderValue)}` : 'No minimum'}
            {row.maxDiscount > 0 ? ` · Max ${fCurrency(row.maxDiscount)}` : ''}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.appliesTo}</TableCell>

      <TableCell>
        <Stack spacing={0.5} sx={{ minWidth: 150 }}>
          <Typography variant="body2">
            {fNumber(row.usedCount)} / {fNumber(row.usageLimitTotal)}
          </Typography>
          <LinearProgress variant="determinate" value={usagePercent} color={usagePercent >= 100 ? 'warning' : 'primary'} sx={{ height: 6, borderRadius: 1 }} />
        </Stack>
      </TableCell>

      <TableCell align="center">
        <Label variant="soft" color="default">
          {row.usageLimitPerUser}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{fDisplayDate(row.expiryDate)}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            from {fDisplayDate(row.startDate)}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={COUPON_STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

MarketingCouponTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onToggleRow: PropTypes.func.isRequired,
  onDeleteRow: PropTypes.func.isRequired,
};

MarketingCouponTableRow.displayName = 'MarketingCouponTableRow';
