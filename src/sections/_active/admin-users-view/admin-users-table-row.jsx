import PropTypes from 'prop-types';
import { memo } from 'react';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { fDisplayDate } from 'src/utils/format-time';
import { formatAdminDateTime } from './admin-users-config';
import { ROLE_COLOR, STATUS_COLOR } from './admin-users-config';

function PermissionsCell({ permissions }) {
  const visible = permissions.slice(0, 2);
  const overflowCount = permissions.length - visible.length;

  return (
    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
      {visible.map((perm) => (
        <Chip key={perm} label={perm} size="small" variant="soft" sx={{ height: 22 }} />
      ))}
      {overflowCount > 0 && (
        <Tooltip title={permissions.slice(2).join(', ')}>
          <Chip label={`+${overflowCount}`} size="small" variant="soft" color="default" sx={{ height: 22 }} />
        </Tooltip>
      )}
    </Stack>
  );
}

// ----------------------------------------------------------------------
// Row actions are intentionally minimal: View, Edit, Reset Password.
// Suspend/Reactivate and Remove live only in the detail modal (status is
// already editable there via the quick form's Status field). Super Admin
// rows are view-only — no more than one Super Admin can exist and their
// record can never be edited, so Edit + Reset Password are hidden.
// ----------------------------------------------------------------------

export const AdminUsersTableRow = memo(({ row, serialNumber, onViewRow, onEditRow, onResetPasswordRow }) => {
  const isSuperAdmin = row.role === 'Super Admin';

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit User', onClick: onEditRow, hidden: isSuperAdmin },
    // {
    //   key: 'reset-password',
    //   icon: 'solar:key-minimalistic-square-bold',
    //   tooltip: 'Reset Password',
    //   color: 'info',
    //   onClick: onResetPasswordRow,
    //   hidden: isSuperAdmin,
    // },
  ];

  return (
    <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell sx={{ maxWidth: 180, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.name}</TableCell>

      <TableCell sx={{ maxWidth: 220, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.email}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={ROLE_COLOR[row.role] || 'default'}>
          {row.role}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell onClick={(event) => event.stopPropagation()} sx={{ maxWidth: 240 }}>
        <PermissionsCell permissions={row.permissions} />
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatAdminDateTime(row.lastLogin)}</TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.createdAt)}</TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

AdminUsersTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onResetPasswordRow: PropTypes.func.isRequired,
};

AdminUsersTableRow.displayName = 'AdminUsersTableRow';
