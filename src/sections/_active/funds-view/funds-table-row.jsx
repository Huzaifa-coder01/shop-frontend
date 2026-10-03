import PropTypes from 'prop-types';
import { memo } from 'react';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';

import { GroupMembersDialog } from 'src/components/custom-dialog';
import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { useBoolean } from 'src/hooks/use-boolean';
import { toast } from 'src/components/snackbar';
import EllipsisCellWithTooltip from 'src/components/table/ellipsis-cell-with-tooltip';
import { fDisplayDate } from 'src/utils/format-time';

import { getGroupByName, getProgressPercent, getStillNeeded, MODE_COLOR, STATUS_COLOR } from './funds-config';

function truncateId(id) {
  return id.length > 12 ? `${id.slice(0, 12)}...` : id;
}

export const FundsTableRow = memo(({ row, serialNumber, onViewRow, onMarkCompletedRow, onCancelRow }) => {
  const membersDialog = useBoolean();
  const progress = getProgressPercent(row);
  const isActive = row.status === 'Active';

  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Fund ID copied to clipboard');
  };

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'complete', icon: 'solar:check-circle-bold', tooltip: 'Mark Completed', color: 'success', onClick: onMarkCompletedRow, hidden: !isActive },
    { key: 'cancel', icon: 'solar:close-circle-bold', tooltip: 'Cancel Fund', color: 'error', onClick: onCancelRow, hidden: !isActive },
  ];

  return (
    <>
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

        <EllipsisCellWithTooltip maxWidth="180px">{row.name}</EllipsisCellWithTooltip>

        <TableCell sx={{ maxWidth: 160, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} onClick={(event) => event.stopPropagation()}>
          <Tooltip title={row.groupName} placement="top" arrow>
            <Link component="button" type="button" variant="body2" underline="hover" sx={{ color: 'text.primary', cursor: 'pointer' }} onClick={membersDialog.onTrue}>
              {row.groupName}
            </Link>
          </Tooltip>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Label variant="soft" color={MODE_COLOR[row.mode] || 'default'}>
            {row.mode}
          </Label>
        </TableCell>

        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
          £{row.goalAmount.toLocaleString()}
        </TableCell>

        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
          £{row.currentAmount.toLocaleString()}
        </TableCell>

        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
          £{row.activeBalance.toLocaleString()}
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Stack spacing={0.5}>
            <LinearProgress variant="determinate" value={progress} color={progress >= 100 ? 'success' : 'warning'} sx={{ height: 6, borderRadius: 1 }} />
            <Box component="span" sx={{ typography: 'caption', color: 'text.disabled' }}>
              {progress}%
            </Box>
          </Stack>
        </TableCell>

        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
          £{getStillNeeded(row).toLocaleString()}
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.members.length} Contributors</TableCell>

        <TableCell>
          <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
            {row.status}
          </Label>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.createdAt)}</TableCell>

        <TableCell onClick={(event) => event.stopPropagation()}>
          <GenericTableRowActions actions={actions} />
        </TableCell>
      </TableRow>

      <GroupMembersDialog group={getGroupByName(row.groupName)} open={membersDialog.value} onClose={membersDialog.onFalse} />
    </>
  );
});

FundsTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onMarkCompletedRow: PropTypes.func.isRequired,
  onCancelRow: PropTypes.func.isRequired,
};

FundsTableRow.displayName = 'FundsTableRow';
