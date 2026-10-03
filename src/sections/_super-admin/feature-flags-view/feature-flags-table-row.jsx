import PropTypes from 'prop-types';
import { memo } from 'react';

import Box from '@mui/material/Box';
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
import { fDisplayDate } from 'src/utils/format-time';

import { ACTION_META, SEVERITY_COLOR, TYPE_COLOR, TYPE_ICON, rolloutColor } from './feature-flags-config';

export const FeatureFlagsTableRow = memo(({ row, serialNumber, onViewRow, onActionRow }) => {
  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Setting ID copied to clipboard');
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

          {row.isKillSwitch && (
            <Tooltip title="Kill switch">
              <Box sx={{ display: 'inline-flex', color: 'error.main' }}>
                <Iconify icon="solar:danger-triangle-bold" width={15} />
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

      <TableCell sx={{ minWidth: 220 }}>
        <Typography variant="body2" noWrap sx={{ maxWidth: 240 }}>
          {row.value}
        </Typography>

        {row.rollout != null && (
          <LinearProgress variant="determinate" value={row.rollout} color={rolloutColor(row.rollout)} sx={{ height: 6, borderRadius: 1, mt: 0.5, maxWidth: 240 }} />
        )}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={SEVERITY_COLOR[row.severity] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {row.version ?? (
          <Typography variant="body2" color="text.disabled">
            —
          </Typography>
        )}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Typography variant="body2">{fDisplayDate(row.updatedAt)}</Typography>
        <Typography variant="caption" color="text.secondary">
          by {row.updatedBy}
        </Typography>
      </TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

FeatureFlagsTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onActionRow: PropTypes.func.isRequired,
};

FeatureFlagsTableRow.displayName = 'FeatureFlagsTableRow';
