import { useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Unstable_Grid2';

import { fDisplayDate, fToNow } from 'src/utils/format-time';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { useCurrentAdmin } from 'src/sections/_super-admin/admin-users-view/use-current-admin';

import { DISPUTE_STATUS_COLOR, DISPUTE_STATUS_OPTIONS, REFUND_STATUS_COLOR, REFUND_TYPES, fUsd } from '../commission-master-config';
import { getDisputes, getRefundRequests, saveDisputes, saveRefundRequests } from '../mocks/mock-finance';

// ----------------------------------------------------------------------

const REFUND_HEAD = [
  { id: 'id', label: 'Request', minWidth: 130 },
  { id: 'type', label: 'Type', minWidth: 130 },
  { id: 'booking', label: 'Booking', minWidth: 110 },
  { id: 'customer', label: 'Customer', minWidth: 150 },
  { id: 'amount', label: 'Amount', align: 'right', minWidth: 140 },
  { id: 'requested', label: 'Requested by', minWidth: 190 },
  { id: 'reason', label: 'Reason', minWidth: 240 },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Actions', width: 110 },
];

const DISPUTE_HEAD = [
  { id: 'id', label: 'Case', minWidth: 120 },
  { id: 'booking', label: 'Booking', minWidth: 110 },
  { id: 'gateway', label: 'Gateway', minWidth: 110 },
  { id: 'city', label: 'City', minWidth: 110 },
  { id: 'amount', label: 'Amount', align: 'right', minWidth: 110 },
  { id: 'reason', label: 'Reason Code', minWidth: 220 },
  { id: 'liability', label: 'Liability', minWidth: 110 },
  { id: 'due', label: 'Evidence due', minWidth: 140 },
  { id: 'status', label: 'Status', minWidth: 160 },
  { id: 'action', label: 'Actions', width: 110 },
];

const LIABILITY_COLOR = { Platform: 'error', Owner: 'warning', Customer: 'info', Gateway: 'success' };

// ----------------------------------------------------------------------

export function RefundsDisputesTab() {
  const currentAdmin = useCurrentAdmin();

  const [refunds, setRefunds] = useState(getRefundRequests);
  const [disputes, setDisputes] = useState(getDisputes);
  const [statusFilter, setStatusFilter] = useState('all');

  const persistRefunds = (next) => {
    setRefunds(next);
    saveRefundRequests(next);
  };

  const persistDisputes = (next) => {
    setDisputes(next);
    saveDisputes(next);
  };

  const pending = refunds.filter((item) => item.status === 'Pending');
  const pendingValue = pending.reduce((sum, item) => sum + item.amount, 0);

  const openDisputes = disputes.filter((item) => item.status === 'Open' || item.status === 'Evidence submitted');
  const disputedValue = openDisputes.reduce((sum, item) => sum + item.amount, 0);

  const decided = disputes.filter((item) => item.status === 'Won' || item.status === 'Lost');
  const winRate = decided.length ? Math.round((decided.filter((item) => item.status === 'Won').length / decided.length) * 100) : 0;

  const visibleDisputes = useMemo(() => (statusFilter === 'all' ? disputes : disputes.filter((item) => item.status === statusFilter)), [disputes, statusFilter]);

  const handleDecide = (request, status) => {
    persistRefunds(refunds.map((item) => (item.id === request.id ? { ...item, status, decidedBy: currentAdmin?.name, decidedAt: new Date().toISOString() } : item)));

    if (status === 'Approved') toast.success(`${request.id} approved — ${fUsd(request.amount)}`);
    else toast.info(`${request.id} rejected`);
  };

  const handleSubmitEvidence = (dispute) => {
    persistDisputes(disputes.map((item) => (item.id === dispute.id ? { ...item, status: 'Evidence submitted' } : item)));
    toast.success(`Evidence submitted for ${dispute.id}`);
  };

  return (
    <Grid container spacing={3}>
      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Awaiting Decision', total: pendingValue, format: 'currency', icon: 'solar:checklist-minimalistic-bold', color: 'warning' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Requests Pending', total: pending.length, icon: 'solar:restart-bold', color: 'info' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Disputed Amount', total: disputedValue, format: 'currency', icon: 'solar:card-recive-bold', color: 'error' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Dispute Win Rate', total: winRate, format: 'percent', icon: 'solar:cup-star-bold', color: 'success' }} />
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Refunds & Goodwill Credits" subheader="Requests that exceed the requesting admin’s own authority land here" sx={{ mb: 1 }} />

          <Scrollbar>
            <Table size="small" sx={{ minWidth: 1300 }}>
              <TableHeadCustom headLabel={REFUND_HEAD} rowCount={refunds.length} />

              <TableBody>
                {refunds.map((request) => {
                  const type = REFUND_TYPES.find((item) => item.value === request.type);
                  const beyondAuthority = request.amount > request.requesterLimit;

                  const actions = [
                    { key: 'approve', icon: 'solar:check-circle-bold', tooltip: 'Approve', color: 'success', onClick: () => handleDecide(request, 'Approved') },
                    { key: 'reject', icon: 'solar:close-circle-bold', tooltip: 'Reject', color: 'error', onClick: () => handleDecide(request, 'Rejected') },
                  ];

                  return (
                    <TableRow key={request.id} hover>
                      <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{request.id}</TableCell>

                      <TableCell>
                        <Label variant="soft" color={type?.color || 'default'} startIcon={<Iconify icon={type?.icon} />}>
                          {request.type}
                        </Label>
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{request.bookingRef}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <Box sx={{ typography: 'body2' }}>{request.customer}</Box>
                        <Box sx={{ typography: 'caption', color: 'text.disabled' }}>{request.city}</Box>
                      </TableCell>

                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                        <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="flex-end">
                          <Box sx={{ typography: 'subtitle2' }}>{fUsd(request.amount)}</Box>

                          {beyondAuthority && (
                            <Tooltip title={`Beyond ${request.requestedBy}’s ${fUsd(request.requesterLimit)} authority`} arrow>
                              <Box sx={{ display: 'flex' }}>
                                <Iconify icon="solar:shield-warning-bold" width={16} sx={{ color: 'warning.main' }} />
                              </Box>
                            </Tooltip>
                          )}
                        </Stack>
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <Box sx={{ typography: 'body2' }}>{request.requestedBy}</Box>
                        <Box sx={{ typography: 'caption', color: 'text.disabled' }}>limit {fUsd(request.requesterLimit)}</Box>
                      </TableCell>

                      <TableCell sx={{ typography: 'body2', color: 'text.secondary' }}>{request.reason}</TableCell>

                      <TableCell>
                        <Label variant="soft" color={REFUND_STATUS_COLOR[request.status] || 'default'}>
                          {request.status}
                        </Label>

                        {request.decidedBy && <Box sx={{ typography: 'caption', color: 'text.disabled', mt: 0.5 }}>by {request.decidedBy}</Box>}
                      </TableCell>

                      <TableCell>
                        {request.status === 'Pending' ? <GenericTableRowActions actions={actions} /> : <Box sx={{ typography: 'caption', color: 'text.disabled' }}>Decided</Box>}
                      </TableCell>
                    </TableRow>
                  );
                })}

                <TableNoData notFound={refunds.length === 0} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader
            title="Chargebacks & Disputes"
            subheader={`${openDisputes.length} open · ${fUsd(disputedValue)} at risk`}
            action={
              <TextField select size="small" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} sx={{ minWidth: 190 }}>
                {DISPUTE_STATUS_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            }
            sx={{ mb: 1 }}
          />

          <Box sx={{ px: 3, pb: 2 }}>
            <Alert severity={openDisputes.some((item) => new Date(item.dueBy) < new Date(Date.now() + 3 * 86400000)) ? 'warning' : 'info'}>
              Evidence not filed by the due date is an automatic loss — the disputed amount and the gateway fee both stay with the platform.
            </Alert>
          </Box>

          <Scrollbar>
            <Table size="small" sx={{ minWidth: 1300 }}>
              <TableHeadCustom headLabel={DISPUTE_HEAD} rowCount={visibleDisputes.length} />

              <TableBody>
                {visibleDisputes.map((dispute) => {
                  const isOpen = dispute.status === 'Open';
                  const dueSoon = isOpen && new Date(dispute.dueBy) < new Date(Date.now() + 3 * 86400000);

                  return (
                    <TableRow key={dispute.id} hover>
                      <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{dispute.id}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{dispute.bookingRef}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{dispute.gateway}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{dispute.city}</TableCell>

                      <TableCell align="right" sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>
                        {fUsd(dispute.amount)}
                      </TableCell>

                      <TableCell sx={{ typography: 'body2', color: 'text.secondary' }}>{dispute.reasonCode}</TableCell>

                      <TableCell>
                        <Label variant="soft" color={LIABILITY_COLOR[dispute.liability] || 'default'}>
                          {dispute.liability}
                        </Label>
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap', color: dueSoon ? 'warning.main' : 'text.primary' }}>
                        {fDisplayDate(dispute.dueBy)}
                        {isOpen && <Box sx={{ typography: 'caption', color: 'text.disabled' }}>{fToNow(dispute.dueBy)} left</Box>}
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color={DISPUTE_STATUS_COLOR[dispute.status] || 'default'}>
                          {dispute.status}
                        </Label>
                      </TableCell>

                      <TableCell>
                        {isOpen ? (
                          <GenericTableRowActions
                            actions={[
                              {
                                key: 'evidence',
                                icon: 'solar:document-add-bold',
                                tooltip: 'Submit evidence',
                                color: 'info',
                                onClick: () => handleSubmitEvidence(dispute),
                              },
                            ]}
                          />
                        ) : (
                          <Box sx={{ typography: 'caption', color: 'text.disabled' }}>—</Box>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}

                <TableNoData notFound={visibleDisputes.length === 0} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}
