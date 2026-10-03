import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import PropTypes from 'prop-types';
import { memo } from 'react';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { GroupMembersDialog } from 'src/components/custom-dialog';
import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { useBoolean } from 'src/hooks/use-boolean';
import { fDate, formatStr } from 'src/utils/format-time';

import { GROUP_ICON_MAP } from './group-icon-options';

const STATUS_COLOR = {
  active: 'success',
  inactive: 'error',
};

export const GroupsTableRow = memo(
  ({ row, serialNumber, isEditing, onEditRow, onDeleteRow }) => {
    const router = useRouter();
    const membersDialog = useBoolean();

    const actions = [
      {
        key: 'members',
        icon: 'solar:users-group-rounded-bold',
        // tooltip: 'View Members',
        onClick: membersDialog.onTrue,
      },
      {
        key: 'edit',
        icon: 'solar:pen-bold',
        // tooltip: 'Edit Group',
        color: isEditing ? 'inherit' : 'default',
        onClick: onEditRow,
      },
      {
        key: 'delete',
        icon: 'solar:trash-bin-trash-bold',
        // tooltip: 'Delete Group',
        color: 'error',
        onClick: onDeleteRow,
      },
    ];

    return (
      <>
        <TableRow hover tabIndex={-1}>
          <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

          <TableCell sx={{ whiteSpace: 'nowrap', py: 1 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar sx={{ bgcolor: row?.accentColor || '#919EAB' }}>
                {GROUP_ICON_MAP[row?.icon] ? (
                  <Box component="img" src={GROUP_ICON_MAP[row.icon].light} alt={GROUP_ICON_MAP[row.icon].label} sx={{ width: 20, height: 20 }} />
                ) : (
                  row?.name?.charAt(0)
                )}
              </Avatar>

              <Box component="span" sx={{ typography: 'subtitle2' }}>
                {row?.name || 'N/A'}
              </Box>
            </Stack>
          </TableCell>

          <TableCell sx={{ maxWidth: 240, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            <Tooltip title={row?.description || ''} placement="top" arrow disableHoverListener={!row?.description}>
              <Box component="span">{row?.description || 'N/A'}</Box>
            </Tooltip>
          </TableCell>

          <TableCell sx={{ whiteSpace: 'nowrap' }}>
            {row?.admin && row?.adminId ? (
              <Link
                component="button"
                type="button"
                variant="body2"
                underline="hover"
                sx={{ color: 'text.primary', cursor: 'pointer' }}
                onClick={(event) => {
                  event.stopPropagation();
                  router.push(paths.superAdminDashboard.userDetails(row.adminId));
                }}
              >
                {row.admin}
              </Link>
            ) : (
              row?.admin || 'N/A'
            )}
          </TableCell>

          <TableCell align="center">{row?.membersCount ?? 0}</TableCell>

          <TableCell>
            <Label variant="soft" color={STATUS_COLOR[row?.status] || 'default'}>
              {row?.status || 'N/A'}
            </Label>
          </TableCell>

          <TableCell sx={{ whiteSpace: 'nowrap' }}>{row?.createdAt ? fDate(row.createdAt, formatStr.uk.date) : 'N/A'}</TableCell>

          <TableCell>
            <GenericTableRowActions actions={actions} />
          </TableCell>
        </TableRow>

        <GroupMembersDialog group={row} open={membersDialog.value} onClose={membersDialog.onFalse} />
      </>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison function for memo
    return (
      prevProps.row._id === nextProps.row._id &&
      prevProps.row.name === nextProps.row.name &&
      prevProps.row.admin === nextProps.row.admin &&
      prevProps.row.membersCount === nextProps.row.membersCount &&
      prevProps.row.status === nextProps.row.status &&
      prevProps.row.createdAt === nextProps.row.createdAt &&
      prevProps.serialNumber === nextProps.serialNumber &&
      prevProps.isEditing === nextProps.isEditing
    );
  }
);

GroupsTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  isEditing: PropTypes.bool,
  onEditRow: PropTypes.func.isRequired,
  onDeleteRow: PropTypes.func.isRequired,
};

GroupsTableRow.displayName = 'GroupsTableRow';
