import PropTypes from 'prop-types';
import { memo } from 'react';

import Box from '@mui/material/Box';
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
import { fDisplayDateTime } from 'src/utils/format-time';

import { ACTION_META, SEVERITY_COLOR, TYPE_COLOR, TYPE_ICON, fGb } from './backups-config';

export const BackupsTableRow = memo(({ row, serialNumber, onViewRow, onActionRow }) => {
  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Job ID copied to clipboard');
  };

  const meta = row.action ? ACTION_META[row.action] : null;

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    ...(meta ? [{ key: row.action, icon: meta.icon, tooltip: meta.tooltip, color: meta.color, onClick: onActionRow }] : []),
  ];

  return (
    <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Typography variant="subtitle2" noWrap sx={{ maxWidth: 260 }}>
            {row.name}
          </Typography>

          {row.raw?.encrypted && (
            <Tooltip title="Encrypted at rest">
              <Box sx={{ display: 'inline-flex', color: 'text.disabled' }}>
                <Iconify icon="solar:lock-password-bold" width={14} />
              </Box>
            </Tooltip>
          )}

          <Tooltip title="Copy ID">
            <IconButton size="small" onClick={handleCopyId}>
              <Iconify icon="solar:copy-bold" width={14} />
            </IconButton>
          </Tooltip>
        </Stack>

        <Tooltip title={row.subtitle} placement="bottom-start">
          <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', maxWidth: 280 }}>
            {row.subtitle}
          </Typography>
        </Tooltip>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={TYPE_COLOR[row.type] || 'default'} startIcon={<Iconify icon={TYPE_ICON[row.type]} />}>
          {row.type}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.scope}</TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        {row.sizeGb == null ? (
          <Typography variant="body2" color="text.disabled">
            —
          </Typography>
        ) : (
          fGb(row.sizeGb)
        )}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Typography variant="body2" color="text.secondary">
          {row.cadence ?? '—'}
        </Typography>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={SEVERITY_COLOR[row.severity] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {row.lastRunAt ? (
          <>
            <Typography variant="body2">{fDisplayDateTime(row.lastRunAt)}</Typography>
            <Typography variant="caption" color="text.secondary">
              by {row.owner}
            </Typography>
          </>
        ) : (
          <Typography variant="body2" color="text.disabled">
            Never
          </Typography>
        )}
      </TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

BackupsTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onActionRow: PropTypes.func.isRequired,
};

BackupsTableRow.displayName = 'BackupsTableRow';
