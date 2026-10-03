import PropTypes from 'prop-types';
import { memo } from 'react';

import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { fToNow } from 'src/utils/format-time';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';

import { DEPARTMENT_MAP, STATUS_COLOR, STATUS_LABEL, formatLimit, getEffectiveStatus } from './admin-users-config';

// ----------------------------------------------------------------------

function AccessExpiryCaption({ accessExpiresAt, status }) {
  if (!accessExpiresAt) return null;

  const expired = status === 'Expired';

  return (
    <Box sx={{ typography: 'caption', color: expired ? 'warning.main' : 'text.secondary', mt: 0.5 }}>
      {expired ? `Expired ${fToNow(accessExpiresAt)} ago` : `Temporary · ${fToNow(accessExpiresAt)} left`}
    </Box>
  );
}

AccessExpiryCaption.propTypes = {
  accessExpiresAt: PropTypes.string,
  status: PropTypes.string,
};

// ----------------------------------------------------------------------
// The Super Admin (system role) is view-only everywhere, and nobody can
// suspend, force-logout or deactivate themselves. Deactivation is a
// request — it goes through maker–checker.
// ----------------------------------------------------------------------

export const AdminUsersTableRow = memo(
  ({ row, role, serialNumber, selected, isSelf, onSelectRow, onViewRow, onEditRow, onToggleSuspendRow, onForceLogoutRow, onDeactivateRow }) => {
    const isSystem = Boolean(role?.isSystem);
    const status = getEffectiveStatus(row);
    const department = DEPARTMENT_MAP[row.department];
    const online = row.sessions?.length > 0 && status === 'Active';
    const overrideCount = Object.keys(row.overrides || {}).length;
    const isProtected = isSystem || isSelf;

    const actions = [
      { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
      { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit', onClick: onEditRow, hidden: isSystem },
      {
        key: 'suspend',
        icon: row.status === 'Suspended' ? 'solar:play-circle-bold' : 'solar:pause-circle-bold',
        tooltip: row.status === 'Suspended' ? 'Reactivate' : 'Suspend',
        color: row.status === 'Suspended' ? 'success' : 'warning',
        onClick: onToggleSuspendRow,
        hidden: isProtected || row.status === 'Inactive',
      },
      {
        key: 'force-logout',
        icon: 'solar:logout-2-bold',
        tooltip: `Force logout (${row.sessions?.length || 0} session${row.sessions?.length === 1 ? '' : 's'})`,
        color: 'error',
        onClick: onForceLogoutRow,
        hidden: isProtected || !row.sessions?.length,
      },
      {
        key: 'deactivate',
        icon: 'solar:user-block-bold',
        tooltip: 'Request deactivation',
        color: 'error',
        onClick: onDeactivateRow,
        hidden: isProtected || row.status === 'Inactive',
      },
    ];

    let lastActive = fToNow(row.lastActiveAt) ? `${fToNow(row.lastActiveAt)} ago` : '—';
    if (online) lastActive = 'Online';

    return (
      <TableRow hover selected={selected} tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
        <TableCell padding="checkbox" onClick={(event) => event.stopPropagation()}>
          <Checkbox checked={selected} disabled={isSystem} onChange={onSelectRow} inputProps={{ 'aria-label': `Select ${row.name}` }} />
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

        <TableCell>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Badge
              overlap="circular"
              variant="dot"
              color="success"
              invisible={!online}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              sx={{ '& .MuiBadge-dot': { width: 10, height: 10, borderRadius: '50%', border: (theme) => `2px solid ${theme.vars.palette.background.paper}` } }}
            >
              <Avatar sx={{ width: 36, height: 36 }}>{row.name.charAt(0)}</Avatar>
            </Badge>

            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>
                {row.name}
                {isSelf && (
                  <Box component="span" sx={{ color: 'text.disabled', fontWeight: 'fontWeightRegular' }}>
                    {' '}
                    (you)
                  </Box>
                )}
              </Box>
              <Box sx={{ typography: 'caption', color: 'text.secondary', whiteSpace: 'nowrap' }}>{row.email}</Box>
            </Box>
          </Stack>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Label variant="soft" color={department?.color || 'default'}>
            {department?.label || row.department}
          </Label>
        </TableCell>

        <TableCell>
          <Box sx={{ typography: 'body2', whiteSpace: 'nowrap' }}>{role?.name || '—'}</Box>
          {overrideCount > 0 && (
            <Box sx={{ typography: 'caption', color: 'info.main' }}>
              +{overrideCount} custom permission{overrideCount === 1 ? '' : 's'}
            </Box>
          )}
        </TableCell>

        <TableCell>
          <Label variant="soft" color={STATUS_COLOR[status] || 'default'}>
            {STATUS_LABEL[status] || status}
          </Label>
          <AccessExpiryCaption accessExpiresAt={row.accessExpiresAt} status={status} />
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
            Refund{' '}
            <Box component="span" sx={{ color: 'text.primary', fontWeight: 'fontWeightSemiBold' }}>
              {formatLimit(row.approvalLimits?.refund)}
            </Box>
          </Box>
          <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
            Payout{' '}
            <Box component="span" sx={{ color: 'text.primary', fontWeight: 'fontWeightSemiBold' }}>
              {formatLimit(row.approvalLimits?.payout)}
            </Box>
          </Box>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap', color: online ? 'success.main' : 'text.secondary', typography: 'body2' }}>{lastActive}</TableCell>

        <TableCell onClick={(event) => event.stopPropagation()}>
          <GenericTableRowActions actions={actions} />
        </TableCell>
      </TableRow>
    );
  }
);

AdminUsersTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  role: PropTypes.object,
  serialNumber: PropTypes.number.isRequired,
  selected: PropTypes.bool,
  isSelf: PropTypes.bool,
  onSelectRow: PropTypes.func.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onToggleSuspendRow: PropTypes.func.isRequired,
  onForceLogoutRow: PropTypes.func.isRequired,
  onDeactivateRow: PropTypes.func.isRequired,
};

AdminUsersTableRow.displayName = 'AdminUsersTableRow';
