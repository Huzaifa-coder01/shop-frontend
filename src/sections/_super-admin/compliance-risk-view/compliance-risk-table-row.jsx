import PropTypes from 'prop-types';
import { memo } from 'react';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { fDisplayDate } from 'src/utils/format-time';

import { getRiskScoreColor, STATUS_COLOR } from './compliance-risk-config';

function truncateId(id) {
  return id.length > 12 ? `${id.slice(0, 12)}...` : id;
}

export const ComplianceRiskTableRow = memo(({ row, serialNumber, onViewRow, onStartReviewRow, onClearRow, onEscalateRow, onSuspendRow }) => {
  const canStartReview = row.status === 'New';
  const canActOn = ['New', 'Reviewing'].includes(row.status);
  const canSuspend = ['New', 'Reviewing', 'Escalated'].includes(row.status);

  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Flag ID copied to clipboard');
  };

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'start-review', icon: 'solar:user-check-bold', tooltip: 'Start Review', color: 'info', onClick: onStartReviewRow, hidden: !canStartReview },
    { key: 'clear', icon: 'solar:check-circle-bold', tooltip: 'Clear Flag', color: 'success', onClick: onClearRow, hidden: !canActOn },
    { key: 'escalate', icon: 'solar:flag-bold', tooltip: 'Escalate', color: 'warning', onClick: onEscalateRow, hidden: !canActOn },
    // { key: 'suspend', icon: 'solar:shield-cross-bold', tooltip: 'Suspend Account', color: 'error', onClick: onSuspendRow, hidden: !canSuspend },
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

      <TableCell sx={{ maxWidth: 180, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.entityName}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={row.entityType === 'User' ? 'primary' : 'secondary'}>
          {row.entityType}
        </Label>
      </TableCell>

      <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.flagType}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.relatedTransactionId || '—'}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.triggeredAt)}</TableCell>

      <TableCell>
        <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.reviewedBy || '—'}</TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

ComplianceRiskTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onStartReviewRow: PropTypes.func.isRequired,
  onClearRow: PropTypes.func.isRequired,
  onEscalateRow: PropTypes.func.isRequired,
  onSuspendRow: PropTypes.func.isRequired,
};

ComplianceRiskTableRow.displayName = 'ComplianceRiskTableRow';
