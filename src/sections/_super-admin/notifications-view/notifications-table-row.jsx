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
import { fDisplayDate } from 'src/utils/format-time';

import { CHANNEL_COLOR, STATUS_COLOR } from './notifications-config';

function truncateId(id) {
  return id.length > 12 ? `${id.slice(0, 12)}...` : id;
}

export const NotificationsTableRow = memo(({ row, serialNumber, onViewRow, onEditRow, onSendTestRow, onSendBroadcastRow, onToggleArchiveRow }) => {
  const isActive = row.status === 'Active';
  const isArchived = row.status === 'Archived';

  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Template ID copied to clipboard');
  };

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit Template', onClick: onEditRow },
    // { key: 'test', icon: 'solar:plain-bold', tooltip: 'Send Test', color: 'info', onClick: onSendTestRow },
    { key: 'broadcast', icon: 'mage:megaphone-a-fill', tooltip: 'Send Broadcast', color: 'success', onClick: onSendBroadcastRow, hidden: !isActive },
    {
      key: 'archive',
      icon: isArchived ? 'solar:refresh-bold' : 'solar:archive-bold',
      tooltip: isArchived ? 'Restore to Draft' : 'Archive',
      color: isArchived ? 'default' : 'error',
      onClick: onToggleArchiveRow,
    },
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

      <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.name}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={CHANNEL_COLOR[row.channel] || 'default'}>
          {row.channel}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.category}</TableCell>

      <TableCell>
        <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.lastSentAt ? fDisplayDate(row.lastSentAt) : '—'}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.updatedAt)}</TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

NotificationsTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onSendTestRow: PropTypes.func.isRequired,
  onSendBroadcastRow: PropTypes.func.isRequired,
  onToggleArchiveRow: PropTypes.func.isRequired,
};

NotificationsTableRow.displayName = 'NotificationsTableRow';
