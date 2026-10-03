import PropTypes from 'prop-types';
import { memo } from 'react';

import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { STATUS_COLOR, getVariance, isOpen } from './reconciliation-config';

function truncateId(id) {
  return id.length > 12 ? `${id.slice(0, 12)}...` : id;
}

const money = (value) => `£${Number(value || 0).toLocaleString()}`;

export const ReconciliationTableRow = memo(({ row, serialNumber, onViewRow, onResolveRow }) => {
  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Run ID copied to clipboard');
  };

  const variance = getVariance(row);

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'resolve', icon: 'solar:check-circle-bold', tooltip: 'Mark Resolved', color: 'success', onClick: onResolveRow, hidden: !isOpen(row.status) },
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

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.gateway}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {fDisplayDate(row.periodStart)} — {fDisplayDate(row.periodEnd)}
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        {money(row.gatewayTotal)}
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        {money(row.ledgerTotal)}
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        <Typography variant="body2" color={variance === 0 ? 'success.main' : 'error.main'}>
          {variance > 0 ? '+' : ''}
          {money(variance)}
        </Typography>
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        <Typography variant="body2" color={row.unmatched ? 'warning.main' : 'text.primary'}>
          {row.unmatched}
        </Typography>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.runBy}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDateTime(row.timestamp)}</TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

ReconciliationTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onResolveRow: PropTypes.func.isRequired,
};

ReconciliationTableRow.displayName = 'ReconciliationTableRow';
