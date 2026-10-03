import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';

import { fToNow } from 'src/utils/format-time';

import { CustomTabs } from 'src/components/custom-tabs';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { APPROVAL_STATUS_COLOR, APPROVAL_TYPE_ICON, MAKER_CHECKER_RULES, fUsd, formatLimit } from '../admin-users-config';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'request', label: 'Request', minWidth: 170 },
  { id: 'maker', label: 'Maker', minWidth: 170 },
  { id: 'details', label: 'Details', minWidth: 280 },
  { id: 'amount', label: 'Amount', align: 'right' },
  { id: 'raised', label: 'Raised', minWidth: 110 },
  { id: 'status', label: 'Status' },
  { id: 'decision', label: 'Checker', minWidth: 170 },
];

const FILTERS = [ 'all', 'Pending', 'Approved', 'Rejected'];

const LIMIT_KEY_BY_TYPE = { Refund: 'refund', Payout: 'payout' };

// Why the current admin may not act on a request — null when they can
export function getApprovalBlockReason(request, currentAdmin) {
  if (request.makerId === currentAdmin?.id) return 'You raised this request — a different admin has to check it';

  const limitKey = LIMIT_KEY_BY_TYPE[request.type];
  const limit = currentAdmin?.approvalLimits?.[limitKey] ?? 0;

  if (limitKey && request.amount > limit) return `Above your ${limitKey} approval limit (${formatLimit(limit)})`;

  return null;
}

// ----------------------------------------------------------------------

export function AdminApprovalsTab({ approvals, admins, roles, currentAdmin, onDecide }) {
  const [filter, setFilter] = useState('Pending');
  const [rejecting, setRejecting] = useState(null);
  const [note, setNote] = useState('');

  const adminById = useMemo(() => Object.fromEntries(admins.map((admin) => [admin.id, admin])), [admins]);
  const roleById = useMemo(() => Object.fromEntries(roles.map((role) => [role.id, role])), [roles]);

  const counts = useMemo(() => {
    const result = { all: approvals.length };
    approvals.forEach((request) => {
      result[request.status] = (result[request.status] || 0) + 1;
    });
    return result;
  }, [approvals]);

  const rows = useMemo(() => (filter === 'all' ? approvals : approvals.filter((request) => request.status === filter)), [approvals, filter]);

  const openReject = (request) => {
    setNote('');
    setRejecting(request);
  };

  const handleConfirmReject = () => {
    onDecide(rejecting, 'Rejected', note.trim());
    setRejecting(null);
  };

  return (
    <Stack spacing={3}>
      <Alert severity="info" icon={<Iconify icon="solar:shield-check-bold" />}>
        <Box sx={{ typography: 'subtitle2', mb: 0.5 }}>Maker–checker is on for sensitive actions</Box>

        <Box component="ul" sx={{ m: 0, pl: 2.5, typography: 'body2' }}>
          {MAKER_CHECKER_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </Box>

        <Box sx={{ typography: 'body2', mt: 0.5 }}>Nobody can check their own request, and checkers can only approve amounts within their own limit.</Box>
      </Alert>

      <Card>
        <CustomTabs value={filter} onChange={(event, value) => setFilter(value)} sx={{ px: 2.5 }}>
          {FILTERS.map((value) => (
            <Tab
              key={value}
              value={value}
              iconPosition="end"
              label={value === 'all' ? 'All' : value}
              icon={
                <Label variant={value === filter ? 'filled' : 'soft'} color={APPROVAL_STATUS_COLOR[value] || 'default'}>
                  {counts[value] || 0}
                </Label>
              }
            />
          ))}
        </CustomTabs>

        <Scrollbar>
          <Table sx={{ minWidth: 1100 }}>
            <TableHeadCustom headLabel={TABLE_HEAD} rowCount={rows.length} />

            <TableBody>
              {rows.map((request) => {
                const maker = adminById[request.makerId];
                const checker = adminById[request.checkerId];
                const blockReason = getApprovalBlockReason(request, currentAdmin);
                const isMaker = request.makerId === currentAdmin?.id;

                return (
                  <TableRow key={request.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            flexShrink: 0,
                            display: 'flex',
                            borderRadius: 1.2,
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: 'primary.lighter',
                            color: 'primary.main',
                          }}
                        >
                          <Iconify icon={APPROVAL_TYPE_ICON[request.type] || 'solar:document-text-bold'} width={20} />
                        </Box>

                        <Box>
                          <Box sx={{ typography: 'subtitle2' }}>{request.type}</Box>
                          <Box sx={{ typography: 'caption', color: 'text.disabled' }}>{request.id}</Box>
                        </Box>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ typography: 'body2' }}>{maker?.name || request.makerId}</Box>
                      <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{roleById[maker?.roleId]?.name}</Box>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ typography: 'subtitle2' }}>{request.target}</Box>
                      <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{request.reason}</Box>
                    </TableCell>

                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      {request.amount ? fUsd(request.amount) : '—'}
                    </TableCell>

                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{fToNow(request.createdAt)} ago</TableCell>

                    <TableCell>
                      <Label variant="soft" color={APPROVAL_STATUS_COLOR[request.status] || 'default'}>
                        {request.status}
                      </Label>
                    </TableCell>

                    <TableCell>
                      {request.status === 'Pending' ? (
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <Tooltip title={blockReason || 'Approve'} arrow>
                            <span>
                              <IconButton color="success" disabled={Boolean(blockReason)} onClick={() => onDecide(request, 'Approved')}>
                                <Iconify icon="solar:check-circle-bold" />
                              </IconButton>
                            </span>
                          </Tooltip>

                          <Tooltip title={isMaker ? 'You raised this request — a different admin has to check it' : 'Reject'} arrow>
                            <span>
                              <IconButton color="error" disabled={isMaker} onClick={() => openReject(request)}>
                                <Iconify icon="solar:close-circle-bold" />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </Stack>
                      ) : (
                        <Box>
                          <Box sx={{ typography: 'body2' }}>{checker?.name || '—'}</Box>
                          <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                            {request.decidedAt ? `${fToNow(request.decidedAt)} ago` : ''}
                            {request.decisionNote ? ` · ${request.decisionNote}` : ''}
                          </Box>
                        </Box>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}

              <TableNoData notFound={rows.length === 0} />
            </TableBody>
          </Table>
        </Scrollbar>
      </Card>

      <Dialog fullWidth maxWidth="xs" open={Boolean(rejecting)} onClose={() => setRejecting(null)}>
        <DialogTitle>Reject {rejecting?.id}</DialogTitle>

        <DialogContent>
          <TextField autoFocus fullWidth multiline minRows={3} label="Reason for the maker" value={note} onChange={(event) => setNote(event.target.value)} sx={{ mt: 1 }} />
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" color="inherit" onClick={() => setRejecting(null)}>
            Cancel
          </Button>

          <Button variant="contained" color="error" disabled={!note.trim()} onClick={handleConfirmReject}>
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}

AdminApprovalsTab.propTypes = {
  approvals: PropTypes.array.isRequired,
  admins: PropTypes.array.isRequired,
  roles: PropTypes.array.isRequired,
  currentAdmin: PropTypes.object,
  onDecide: PropTypes.func.isRequired,
};
