import { useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';

import { fDateTime, fDisplayDate } from 'src/utils/format-time';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

import { GATEWAY_STATUS_COLOR, KEY_ROTATION_WARNING_DAYS, RECON_STATUS_COLOR, fPct, fUsd, getKeyAge, getVariance, isKeyOverdue } from '../commission-master-config';
import { RECONCILIATION_RUNS, UNMATCHED_ITEMS, getGateways, saveGateways } from '../mocks/mock-finance';

// ----------------------------------------------------------------------

const GATEWAY_HEAD = [
  { id: 'name', label: 'Gateway', minWidth: 180 },
  { id: 'status', label: 'Status' },
  { id: 'countries', label: 'Countries', minWidth: 120 },
  { id: 'fees', label: 'Their fee', minWidth: 140 },
  { id: 'settlement', label: 'Settles in' },
  { id: 'key', label: 'API Key', minWidth: 220 },
  { id: 'action', label: 'Actions', width: 110 },
];

const RECON_HEAD = [
  { id: 'id', label: 'Run', minWidth: 110 },
  { id: 'gateway', label: 'Gateway', minWidth: 110 },
  { id: 'period', label: 'Period', minWidth: 200 },
  { id: 'gatewayTotal', label: 'Gateway Total', align: 'right', minWidth: 140 },
  { id: 'ledgerTotal', label: 'Ledger Total', align: 'right', minWidth: 140 },
  { id: 'variance', label: 'Variance', align: 'right', minWidth: 130 },
  { id: 'matched', label: 'Matched', align: 'right' },
  { id: 'status', label: 'Status', minWidth: 130 },
];

const UNMATCHED_HEAD = [
  { id: 'reference', label: 'Reference', minWidth: 120 },
  { id: 'gateway', label: 'Gateway', minWidth: 110 },
  { id: 'city', label: 'City', minWidth: 110 },
  { id: 'gatewayAmount', label: 'Gateway', align: 'right', minWidth: 110 },
  { id: 'ledgerAmount', label: 'Ledger', align: 'right', minWidth: 110 },
  { id: 'reason', label: 'Why it did not match', minWidth: 320 },
];

const maskedKey = (gateway) => `sk_live_••••••••${gateway.apiKeyLast4}`;

// ----------------------------------------------------------------------

export function GatewaysTab() {
  const [gateways, setGateways] = useState(getGateways);
  const [confirm, setConfirm] = useState(null);

  const persist = (next) => {
    setGateways(next);
    saveGateways(next);
  };

  const overdueKeys = gateways.filter((gateway) => isKeyOverdue(gateway));
  const liveGateways = gateways.filter((gateway) => gateway.status === 'Live');
  const unhealthy = gateways.filter((gateway) => gateway.status === 'Live' && !gateway.healthy);

  const totalVariance = useMemo(() => RECONCILIATION_RUNS.reduce((sum, run) => sum + Math.abs(getVariance(run)), 0), []);
  const unmatchedCount = useMemo(() => RECONCILIATION_RUNS.reduce((sum, run) => sum + run.unmatched, 0), []);

  const handleRotate = (gateway) => {
    setConfirm({
      title: `Rotate the ${gateway.name} API key?`,
      content: 'The current key stops working immediately. Anything still using it — background jobs, webhooks — will start failing until it is updated.',
      actionLabel: 'Rotate key',
      onConfirm: () => {
        const last4 = Math.random().toString(16).slice(2, 6);
        persist(gateways.map((item) => (item.id === gateway.id ? { ...item, apiKeyLast4: last4, keyRotatedAt: new Date().toISOString() } : item)));
        toast.success(`${gateway.name} key rotated — now ending ${last4}`);
      },
    });
  };

  const handleToggleStatus = (gateway) => {
    const nextStatus = gateway.status === 'Disabled' ? 'Live' : 'Disabled';

    setConfirm({
      title: `${nextStatus === 'Disabled' ? 'Disable' : 'Enable'} ${gateway.name}?`,
      content:
        nextStatus === 'Disabled'
          ? 'New payments stop routing to this gateway straight away. Settlements already in flight still complete.'
          : 'Payments can route to this gateway again.',
      actionLabel: nextStatus === 'Disabled' ? 'Disable' : 'Enable',
      onConfirm: () => {
        persist(gateways.map((item) => (item.id === gateway.id ? { ...item, status: nextStatus } : item)));
        toast.success(`${gateway.name} ${nextStatus === 'Disabled' ? 'disabled' : 'enabled'}`);
      },
    });
  };

  return (
    <>
      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Live Gateways', total: liveGateways.length, icon: 'solar:card-transfer-bold', color: 'success' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Keys Overdue', total: overdueKeys.length, icon: 'solar:key-minimalistic-square-bold', color: overdueKeys.length ? 'error' : 'success' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Unmatched Items', total: unmatchedCount, icon: 'solar:magnifer-bold', color: unmatchedCount ? 'warning' : 'success' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Total Variance', total: totalVariance, format: 'currency', icon: 'solar:scale-bold', color: 'warning' }} />
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader title="Gateway Accounts" subheader="Routing, fees and API key rotation" sx={{ mb: 1 }} />

            {(overdueKeys.length > 0 || unhealthy.length > 0) && (
              <Box sx={{ px: 3, pb: 2 }}>
                <Stack spacing={1.5}>
                  {overdueKeys.length > 0 && (
                    <Alert severity="error">{overdueKeys.map((gateway) => gateway.name).join(', ')} — API key older than the rotation policy. Rotate it.</Alert>
                  )}

                  {unhealthy.length > 0 && <Alert severity="warning">{unhealthy.map((gateway) => gateway.name).join(', ')} is reporting degraded webhooks.</Alert>}
                </Stack>
              </Box>
            )}

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 1100 }}>
                <TableHeadCustom headLabel={GATEWAY_HEAD} rowCount={gateways.length} />

                <TableBody>
                  {gateways.map((gateway) => {
                    const age = getKeyAge(gateway);
                    const overdue = isKeyOverdue(gateway);
                    const dueSoon = !overdue && age != null && age >= (gateway.rotationDays ?? 90) - KEY_ROTATION_WARNING_DAYS;

                    return (
                      <TableRow key={gateway.id} hover>
                        <TableCell>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Box sx={{ typography: 'subtitle2' }}>{gateway.name}</Box>

                            {!gateway.healthy && gateway.status === 'Live' && <Iconify icon="solar:danger-triangle-bold" width={16} sx={{ color: 'warning.main' }} />}
                          </Stack>

                          <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{gateway.type}</Box>
                        </TableCell>

                        <TableCell>
                          <Label variant="soft" color={GATEWAY_STATUS_COLOR[gateway.status] || 'default'}>
                            {gateway.status}
                          </Label>
                        </TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{gateway.countries}</TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {fPct(gateway.feePct)} + {fUsd(gateway.feeFlat)}
                        </TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{gateway.settlementDays}d</TableCell>

                        <TableCell>
                          <Box sx={{ typography: 'caption', fontFamily: 'monospace' }}>{maskedKey(gateway)}</Box>

                          <Box sx={{ typography: 'caption', color: overdue ? 'error.main' : dueSoon ? 'warning.main' : 'text.disabled' }}>
                            {age} days old · rotate every {gateway.rotationDays}d
                          </Box>
                        </TableCell>

                        <TableCell>
                          <GenericTableRowActions
                            actions={[
                              {
                                key: 'rotate',
                                icon: 'solar:key-minimalistic-square-bold',
                                tooltip: 'Rotate API key',
                                color: overdue ? 'error' : 'info',
                                onClick: () => handleRotate(gateway),
                              },
                              {
                                key: 'toggle',
                                icon: gateway.status === 'Disabled' ? 'solar:play-circle-bold' : 'solar:pause-circle-bold',
                                tooltip: gateway.status === 'Disabled' ? 'Enable gateway' : 'Disable gateway',
                                color: gateway.status === 'Disabled' ? 'success' : 'warning',
                                onClick: () => handleToggleStatus(gateway),
                              },
                            ]}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  <TableNoData notFound={gateways.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader title="Reconciliation" subheader="Gateway settlement reports against the platform ledger" sx={{ mb: 1 }} />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 1100 }}>
                <TableHeadCustom headLabel={RECON_HEAD} rowCount={RECONCILIATION_RUNS.length} />

                <TableBody>
                  {RECONCILIATION_RUNS.map((run) => {
                    const variance = getVariance(run);

                    return (
                      <TableRow key={run.id} hover>
                        <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{run.id}</TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{run.gateway}</TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {fDisplayDate(run.periodStart)} → {fDisplayDate(run.periodEnd)}
                          <Box sx={{ typography: 'caption', color: 'text.disabled' }}>run {fDateTime(run.runAt)}</Box>
                        </TableCell>

                        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                          {fUsd(run.gatewayTotal)}
                        </TableCell>

                        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                          {fUsd(run.ledgerTotal)}
                        </TableCell>

                        <TableCell align="right" sx={{ whiteSpace: 'nowrap', color: variance === 0 ? 'success.main' : 'warning.main', typography: 'subtitle2' }}>
                          {variance === 0 ? '—' : fUsd(variance)}
                        </TableCell>

                        <TableCell align="right">
                          {run.matched}
                          {run.unmatched > 0 && (
                            <Box component="span" sx={{ typography: 'caption', color: 'warning.main' }}>
                              {' '}
                              (+{run.unmatched})
                            </Box>
                          )}
                        </TableCell>

                        <TableCell>
                          <Label variant="soft" color={RECON_STATUS_COLOR[run.status] || 'default'}>
                            {run.status}
                          </Label>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader title="Unmatched items" subheader="Every line that stopped a run from balancing" sx={{ mb: 1 }} />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 1000 }}>
                <TableHeadCustom headLabel={UNMATCHED_HEAD} rowCount={UNMATCHED_ITEMS.length} />

                <TableBody>
                  {UNMATCHED_ITEMS.map((item) => (
                    <TableRow key={item.id} hover>
                      <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{item.reference}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{item.gateway}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{item.city}</TableCell>

                      <TableCell align="right" sx={{ whiteSpace: 'nowrap', color: item.gatewayAmount ? 'text.primary' : 'text.disabled' }}>
                        {item.gatewayAmount ? fUsd(item.gatewayAmount) : '—'}
                      </TableCell>

                      <TableCell align="right" sx={{ whiteSpace: 'nowrap', color: item.ledgerAmount ? 'text.primary' : 'text.disabled' }}>
                        {item.ledgerAmount ? fUsd(item.ledgerAmount) : '—'}
                      </TableCell>

                      <TableCell sx={{ typography: 'body2', color: 'text.secondary' }}>{item.reason}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        title={confirm?.title}
        content={confirm?.content}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              confirm.onConfirm();
              setConfirm(null);
            }}
          >
            {confirm?.actionLabel}
          </Button>
        }
      />
    </>
  );
}
