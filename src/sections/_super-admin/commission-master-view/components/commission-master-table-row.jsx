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
import { fDisplayDate } from 'src/utils/format-time';

import { COMMISSION_ACTION_META, COMMISSION_SEVERITY_COLOR, COMMISSION_TYPE_COLOR, COMMISSION_TYPE_ICON } from '../commission-master-config';

export const CommissionMasterTableRow = memo(({ row, serialNumber, onViewRow, onActionRow }) => {
  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('ID copied to clipboard');
  };

  const meta = row.action ? COMMISSION_ACTION_META[row.action] : null;

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    ...(meta ? [{ key: row.action, icon: meta.icon, tooltip: meta.tooltip, color: meta.color, onClick: onActionRow }] : []),
  ];

  return (
    <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Typography variant="subtitle2" noWrap sx={{ maxWidth: 280 }}>
            {row.name}
          </Typography>

          <Tooltip title="Copy ID">
            <IconButton size="small" onClick={handleCopyId}>
              <Iconify icon="solar:copy-bold" width={14} />
            </IconButton>
          </Tooltip>
        </Stack>

        <Tooltip title={row.subtitle} placement="bottom-start">
          <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', maxWidth: 300 }}>
            {row.subtitle}
          </Typography>
        </Tooltip>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={COMMISSION_TYPE_COLOR[row.type] || 'default'} startIcon={<Iconify icon={COMMISSION_TYPE_ICON[row.type]} />}>
          {row.type}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.scope}</TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        <Typography variant="subtitle2">{row.value}</Typography>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={COMMISSION_SEVERITY_COLOR[row.severity] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {row.effectiveFrom ? (
          <>
            <Typography variant="body2">{fDisplayDate(row.effectiveFrom)}</Typography>
            {row.effectiveTo && (
              <Typography variant="caption" color="text.secondary">
                until {fDisplayDate(row.effectiveTo)}
              </Typography>
            )}
          </>
        ) : (
          <Typography variant="body2" color="text.disabled">
            —
          </Typography>
        )}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.updatedBy}</TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

CommissionMasterTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onActionRow: PropTypes.func.isRequired,
};

CommissionMasterTableRow.displayName = 'CommissionMasterTableRow';
