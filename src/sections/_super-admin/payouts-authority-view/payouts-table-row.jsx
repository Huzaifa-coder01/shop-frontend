import PropTypes from 'prop-types';
import { memo } from 'react';

import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import EllipsisCellWithTooltip from 'src/components/table/ellipsis-cell-with-tooltip';
import { fDisplayDate } from 'src/utils/format-time';

import { STATUS_COLOR, PAYOUT_TYPE_OPTIONS, isHoldable, isReleasable } from './payouts-config';

const TYPE_COLOR = PAYOUT_TYPE_OPTIONS.reduce((acc, option) => {
  acc[option.value] = option.color;
  return acc;
}, {});

function truncateId(id) {
  return id.length > 10 ? `${id.slice(0, 10)}...` : id;
}

export const PayoutTableRow = memo(({ row, serialNumber, hideInitiatedBy, onViewRow, onReleaseRow, onHoldRow, onRetryRow }) => {
  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Payout ID copied to clipboard');
  };

  const commissionAmount = row.commissionAmount ?? row.feeCollected ?? 0;
  const netPayout = row.netPayout ?? Math.max((row.totalAmount || 0) - commissionAmount - (row.serviceFee || 0) - (row.tax || 0), 0);

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'release', icon: 'solar:hand-money-bold', tooltip: 'Release Payout', color: 'success', onClick: onReleaseRow, hidden: !isReleasable(row.status) },
    { key: 'hold', icon: 'solar:pause-bold', tooltip: 'Put On Hold', color: 'warning', onClick: onHoldRow, hidden: !isHoldable(row.status) },
    { key: 'retry', icon: 'solar:refresh-bold', tooltip: 'Retry Failed Payout', color: 'error', onClick: onRetryRow, hidden: row.status !== 'Failed' },
  ];

  return (
    <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }} onClick={(event) => event.stopPropagation()}>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Tooltip title={row.id}>
            <span>{truncateId(row.id)}</span>
          </Tooltip>
          <Tooltip title="Copy ID">
            <IconButton size="small" onClick={handleCopyId}>
              <Iconify icon="solar:copy-bold" width={16} />
            </IconButton>
          </Tooltip>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={TYPE_COLOR[row.type] || 'default'}>
          {row.type}
        </Label>
      </TableCell>

      <EllipsisCellWithTooltip maxWidth="180px">{row.title}</EllipsisCellWithTooltip>

      <EllipsisCellWithTooltip maxWidth="180px">{row.ownerName || row.initiatedByName || '—'}</EllipsisCellWithTooltip>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.category || '—'}</TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        £{Number(row.totalAmount || 0).toLocaleString()}
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        £{Number(commissionAmount).toLocaleString()}
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        £{Number(netPayout).toLocaleString()}
      </TableCell>

      <TableCell>
        <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.approvedBy || '—'}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.payoutSchedule || 'Instant'}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.createdAt || row.updatedAt)}</TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

PayoutTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  hideInitiatedBy: PropTypes.bool,
  onViewRow: PropTypes.func.isRequired,
  onReleaseRow: PropTypes.func.isRequired,
  onHoldRow: PropTypes.func.isRequired,
  onRetryRow: PropTypes.func.isRequired,
};

PayoutTableRow.displayName = 'PayoutTableRow';
