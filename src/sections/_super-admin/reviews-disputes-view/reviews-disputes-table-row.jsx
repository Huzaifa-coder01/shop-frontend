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

import { isReviewDueOverdue, STATUS_COLOR, TYPE_COLOR } from './reviews-disputes-config';

function truncateId(id) {
  return id.length > 12 ? `${id.slice(0, 12)}...` : id;
}

export const ReviewsDisputesTableRow = memo(({ row, serialNumber, onViewRow, onSubmitEvidenceRow, onMarkWonRow, onMarkLostRow, onEscalateRow }) => {
  const overdue = isReviewDueOverdue(row);
  const canModerate = ['Pending', 'Needs Edit', 'Escalated'].includes(row.status);
  const canResolve = row.status === 'Pending';

  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Review ID copied to clipboard');
  };

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Review', onClick: onViewRow },
    { key: 'approve', icon: 'solar:check-circle-bold', tooltip: 'Approve', color: 'success', onClick: onMarkWonRow, hidden: !canModerate },
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit Review', color: 'info', onClick: onSubmitEvidenceRow, hidden: !canModerate },
    { key: 'reject', icon: 'solar:close-circle-bold', tooltip: 'Reject', color: 'error', onClick: onMarkLostRow, hidden: !canModerate },
    { key: 'unpublish', icon: 'solar:archive-bold', tooltip: 'Unpublish', color: 'warning', onClick: onEscalateRow, hidden: !canResolve },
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

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.product}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.reviewer}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.rating}/5</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={TYPE_COLOR[row.type] || 'default'}>
          {row.type}
        </Label>
      </TableCell>

      <TableCell>
        <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.updatedAt)}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Typography variant="body2" color={overdue ? 'error.main' : 'text.primary'}>
            {row.moderationDueAt ? fDisplayDate(row.moderationDueAt) : 'N/A'}
          </Typography>
          {overdue && (
            <Tooltip title="Moderation due date passed">
              <Iconify icon="solar:danger-bold" width={16} color="error.main" />
            </Tooltip>
          )}
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.assignedTo}</TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

ReviewsDisputesTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onSubmitEvidenceRow: PropTypes.func.isRequired,
  onMarkWonRow: PropTypes.func.isRequired,
  onMarkLostRow: PropTypes.func.isRequired,
  onEscalateRow: PropTypes.func.isRequired,
};

ReviewsDisputesTableRow.displayName = 'ReviewsDisputesTableRow';
