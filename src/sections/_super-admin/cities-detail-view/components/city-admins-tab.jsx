import PropTypes from 'prop-types';
import { useEffect, useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate } from 'src/utils/format-time';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { CITY_ADMIN_SCOPES, CITY_ADMIN_SCOPE_MAP } from '../../cities-view/cities-config';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'admin', label: 'Administrator', minWidth: 220 },
  { id: 'role', label: 'Platform role', minWidth: 170 },
  { id: 'scope', label: 'Scope in this city', minWidth: 200 },
  { id: 'assigned', label: 'Assigned' },
  { id: 'action', label: 'Actions', width: 110 },
];

// ----------------------------------------------------------------------

function AssignAdminDialog({ open, admins, assignedIds, onClose, onAssign }) {
  const [adminId, setAdminId] = useState('');
  const [scope, setScope] = useState('City Manager');

  useEffect(() => {
    if (!open) return;
    setAdminId('');
    setScope('City Manager');
  }, [open]);

  const available = admins.filter((admin) => !assignedIds.includes(admin.id) && admin.status === 'Active');

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <DialogTitle>Assign administrator</DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField select fullWidth label="Administrator" value={adminId} onChange={(event) => setAdminId(event.target.value)}>
            {available.map((admin) => (
              <MenuItem key={admin.id} value={admin.id}>
                {admin.name} — {admin.email}
              </MenuItem>
            ))}
          </TextField>

          <TextField select fullWidth label="Scope in this city" value={scope} onChange={(event) => setScope(event.target.value)}>
            {CITY_ADMIN_SCOPES.map((item) => (
              <MenuItem key={item.value} value={item.value}>
                {item.label}
              </MenuItem>
            ))}
          </TextField>

          <Typography variant="caption" color="text.secondary">
            {CITY_ADMIN_SCOPE_MAP[scope]?.description} Their platform role still applies everywhere else.
          </Typography>

          {available.length === 0 && <Alert severity="info">Every active administrator is already assigned to this city.</Alert>}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          disabled={!adminId}
          onClick={() => {
            onAssign({ adminId, scope });
            onClose();
          }}
          sx={{ px: 3 }}
        >
          Assign
        </Button>
      </DialogActions>
    </Dialog>
  );
}

AssignAdminDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  admins: PropTypes.array.isRequired,
  assignedIds: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  onAssign: PropTypes.func.isRequired,
};

// ----------------------------------------------------------------------

export function CityAdminsTab({ city, admins, roleById, canManage, onAssignAdmin, onChangeScope, onRemoveAdmin }) {
  const dialog = useBoolean();

  const adminById = useMemo(() => Object.fromEntries(admins.map((admin) => [admin.id, admin])), [admins]);

  const assigned = city.admins ?? [];
  const assignedIds = assigned.map((item) => item.adminId);

  const hasManager = assigned.some((item) => item.scope === 'City Manager');

  return (
    <>
      <Card>
        <CardHeader
          title="City administrators"
          subheader="Admins whose access is scoped to this city"
          action={
            canManage && (
              <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={dialog.onTrue}>
                Assign Admin
              </Button>
            )
          }
          sx={{ mb: 1 }}
        />

        {!hasManager && (
          <Box sx={{ px: 3, pb: 2 }}>
            <Alert severity="warning">No City Manager assigned — the launch checklist needs one before this city goes live.</Alert>
          </Box>
        )}

        <Scrollbar>
          <Table sx={{ minWidth: 900 }}>
            <TableHeadCustom headLabel={TABLE_HEAD} rowCount={assigned.length} />

            <TableBody>
              {assigned.map((item) => {
                const admin = adminById[item.adminId];
                const scope = CITY_ADMIN_SCOPE_MAP[item.scope];

                const actions = [{ key: 'remove', icon: 'solar:close-circle-bold', tooltip: 'Remove from city', color: 'error', onClick: () => onRemoveAdmin(item) }];

                return (
                  <TableRow key={item.adminId} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ width: 36, height: 36 }}>{admin?.name?.charAt(0) ?? '?'}</Avatar>

                        <Box sx={{ minWidth: 0 }}>
                          <Box sx={{ typography: 'subtitle2' }}>{admin?.name ?? item.adminId}</Box>
                          <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{admin?.email}</Box>
                        </Box>
                      </Stack>
                    </TableCell>

                    <TableCell sx={{ typography: 'body2' }}>{roleById[admin?.roleId]?.name ?? '—'}</TableCell>

                    <TableCell>
                      {canManage ? (
                        <TextField select size="small" value={item.scope} onChange={(event) => onChangeScope(item, event.target.value)} sx={{ minWidth: 170 }}>
                          {CITY_ADMIN_SCOPES.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      ) : (
                        <Label variant="soft" color={scope?.color || 'default'}>
                          {item.scope}
                        </Label>
                      )}
                    </TableCell>

                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(item.assignedAt)}</TableCell>

                    <TableCell>{canManage ? <GenericTableRowActions actions={actions} /> : <Box sx={{ typography: 'caption', color: 'text.disabled' }}>Read only</Box>}</TableCell>
                  </TableRow>
                );
              })}

              <TableNoData notFound={assigned.length === 0} />
            </TableBody>
          </Table>
        </Scrollbar>
      </Card>

      <AssignAdminDialog open={dialog.value} admins={admins} assignedIds={assignedIds} onClose={dialog.onFalse} onAssign={onAssignAdmin} />
    </>
  );
}

CityAdminsTab.propTypes = {
  city: PropTypes.object.isRequired,
  admins: PropTypes.array.isRequired,
  roleById: PropTypes.object.isRequired,
  canManage: PropTypes.bool,
  onAssignAdmin: PropTypes.func.isRequired,
  onChangeScope: PropTypes.func.isRequired,
  onRemoveAdmin: PropTypes.func.isRequired,
};
