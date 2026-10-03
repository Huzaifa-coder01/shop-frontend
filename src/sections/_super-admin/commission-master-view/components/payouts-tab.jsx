import { useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Checkbox from '@mui/material/Checkbox';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Unstable_Grid2';

import { fDateTime, fDisplayDate } from 'src/utils/format-time';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { useCurrentAdmin } from 'src/sections/_super-admin/admin-users-view/use-current-admin';

import { PAYOUT_CADENCES, PAYOUT_STATUS_COLOR, fUsd, needsSecondApproval } from '../commission-master-config';
import { getPayoutBatches, getPayoutSchedules, getPayoutThresholds, savePayoutBatches, savePayoutSchedules, savePayoutThresholds } from '../mocks/mock-finance';

// ----------------------------------------------------------------------

const BATCH_HEAD = [
  { id: 'select', label: '', width: 52 },
  { id: 'id', label: 'Batch', minWidth: 120 },
  { id: 'city', label: 'Scope', minWidth: 130 },
  { id: 'owners', label: 'Owners', align: 'right' },
  { id: 'amount', label: 'Amount', align: 'right', minWidth: 120 },
  { id: 'scheduled', label: 'Scheduled for', minWidth: 140 },
  { id: 'gateway', label: 'Gateway', minWidth: 110 },
  { id: 'status', label: 'Status', minWidth: 150 },
  { id: 'note', label: 'Note', minWidth: 200 },
];

const THRESHOLD_HEAD = [
  { id: 'role', label: 'Platform Role', minWidth: 180 },
  { id: 'single', label: 'Single payout limit', align: 'right', minWidth: 170 },
  { id: 'daily', label: 'Daily total limit', align: 'right', minWidth: 170 },
  { id: 'second', label: 'Second Approval', minWidth: 150 },
];

const SCHEDULE_HEAD = [
  { id: 'name', label: 'Schedule', minWidth: 200 },
  { id: 'cadence', label: 'Cadence', minWidth: 150 },
  { id: 'cutoff', label: 'Cut-off' },
  { id: 'cities', label: 'Applies to', minWidth: 180 },
  { id: 'next', label: 'Next Run', minWidth: 140 },
  { id: 'auto', label: 'Auto-Release', width: 130 },
];

const RELEASABLE = ['Draft', 'Scheduled', 'Awaiting Approval'];

// ----------------------------------------------------------------------

export function PayoutsTab() {
  const currentAdmin = useCurrentAdmin();

  const [batches, setBatches] = useState(getPayoutBatches);
  const [schedules, setSchedules] = useState(getPayoutSchedules);
  const [thresholds, setThresholds] = useState(getPayoutThresholds);
  const [selected, setSelected] = useState([]);
  const [confirm, setConfirm] = useState(null);

  const myThreshold = useMemo(() => thresholds.find((item) => item.roleId === currentAdmin?.roleId), [thresholds, currentAdmin]);

  const persistBatches = (next) => {
    setBatches(next);
    savePayoutBatches(next);
  };

  const selectable = batches.filter((batch) => RELEASABLE.includes(batch.status));
  const selectedBatches = batches.filter((batch) => selected.includes(batch.id));
  const selectedTotal = selectedBatches.reduce((sum, batch) => sum + batch.amount, 0);

  const totals = useMemo(
    () =>
      batches.reduce(
        (acc, batch) => {
          if (batch.status === 'Released') acc.released += batch.amount;
          if (batch.status === 'Scheduled' || batch.status === 'Draft') acc.scheduled += batch.amount;
          if (batch.status === 'Awaiting Approval') acc.awaiting += batch.amount;
          if (batch.status === 'Failed') acc.failed += batch.amount;
          return acc;
        },
        { released: 0, scheduled: 0, awaiting: 0, failed: 0 }
      ),
    [batches]
  );

  const toggleRow = (id) => setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  const toggleAll = (checked) => setSelected(checked ? selectable.map((batch) => batch.id) : []);

  // Anything over the releasing role's single-payout limit can't be
  // released here — it goes back to the queue for a second administrator.
  const handleBulkRelease = () => {
    const overLimit = selectedBatches.filter((batch) => needsSecondApproval(batch.amount, myThreshold));
    const releasable = selectedBatches.filter((batch) => !needsSecondApproval(batch.amount, myThreshold));

    setConfirm({
      title: `Release ${selectedBatches.length} payout batch${selectedBatches.length === 1 ? '' : 'es'}?`,
      content:
        overLimit.length > 0
          ? `${releasable.length} batch(es) totalling ${fUsd(releasable.reduce((sum, batch) => sum + batch.amount, 0))} will be released now. ${overLimit.length} above your ${fUsd(myThreshold?.singlePayout ?? 0)} limit will be sent for a second approval.`
          : `${fUsd(selectedTotal)} will be sent to ${selectedBatches.reduce((sum, batch) => sum + batch.ownerCount, 0)} owners.`,
      actionLabel: 'Release',
      onConfirm: () => {
        persistBatches(
          batches.map((batch) => {
            if (!selected.includes(batch.id)) return batch;

            if (needsSecondApproval(batch.amount, myThreshold)) {
              return { ...batch, status: 'Awaiting Approval', note: `Above ${currentAdmin?.name}’s payout authority — needs a second approver.` };
            }

            return { ...batch, status: 'Released', releasedAt: new Date().toISOString(), releasedBy: currentAdmin?.name };
          })
        );

        setSelected([]);

        if (overLimit.length > 0) toast.info(`${releasable.length} released · ${overLimit.length} sent for approval`);
        else toast.success(`${releasable.length} batch(es) released`);
      },
    });
  };

  const handleThresholdChange = (id, key, value) => {
    const next = thresholds.map((item) => (item.id === id ? { ...item, [key]: Number(value) || 0 } : item));
    setThresholds(next);
    savePayoutThresholds(next);
  };

  const handleToggleAutoRelease = (schedule) => {
    const next = schedules.map((item) => (item.id === schedule.id ? { ...item, autoRelease: !item.autoRelease } : item));
    setSchedules(next);
    savePayoutSchedules(next);
    toast.success(`${schedule.name} auto-release ${schedule.autoRelease ? 'off' : 'on'}`);
  };

  return (
    <>
      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Released this month', total: totals.released, format: 'currency', icon: 'solar:hand-money-bold', color: 'success' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Scheduled', total: totals.scheduled, format: 'currency', icon: 'solar:calendar-bold', color: 'info' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Awaiting Approval', total: totals.awaiting, format: 'currency', icon: 'solar:checklist-minimalistic-bold', color: 'warning' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Failed', total: totals.failed, format: 'currency', icon: 'solar:close-circle-bold', color: 'error' }} />
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader
              title="Payout Batches"
              subheader={
                myThreshold
                  ? `Your authority: ${fUsd(myThreshold.singlePayout)} per batch, ${fUsd(myThreshold.dailyTotal)} per day`
                  : 'You have no payout authority on this platform'
              }
              action={
                selected.length > 0 && (
                  <Button variant="contained" startIcon={<Iconify icon="solar:hand-money-bold" width={18} />} onClick={handleBulkRelease}>
                    Release {selected.length} · {fUsd(selectedTotal)}
                  </Button>
                )
              }
              sx={{ mb: 1 }}
            />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 1200 }}>
                <TableHeadCustom headLabel={BATCH_HEAD.slice(1)} rowCount={selectable.length} numSelected={selected.length} onSelectAllRows={(checked) => toggleAll(checked)} />

                <TableBody>
                  {batches.map((batch) => {
                    const canSelect = RELEASABLE.includes(batch.status);
                    const overLimit = needsSecondApproval(batch.amount, myThreshold);

                    return (
                      <TableRow key={batch.id} hover selected={selected.includes(batch.id)}>
                        <TableCell padding="checkbox">
                          <Checkbox checked={selected.includes(batch.id)} disabled={!canSelect} onChange={() => toggleRow(batch.id)} />
                        </TableCell>

                        <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{batch.id}</TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{batch.city}</TableCell>

                        <TableCell align="right">{batch.ownerCount}</TableCell>

                        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                          <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="flex-end">
                            <Box sx={{ typography: 'subtitle2' }}>{fUsd(batch.amount)}</Box>

                            {canSelect && overLimit && (
                              <Tooltip title="Above your single-payout limit — needs a second approver" arrow>
                                <Box sx={{ display: 'flex' }}>
                                  <Iconify icon="solar:shield-warning-bold" width={16} sx={{ color: 'warning.main' }} />
                                </Box>
                              </Tooltip>
                            )}
                          </Stack>
                        </TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(batch.scheduledFor)}</TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{batch.gateway}</TableCell>

                        <TableCell>
                          <Label variant="soft" color={PAYOUT_STATUS_COLOR[batch.status] || 'default'}>
                            {batch.status}
                          </Label>

                          {batch.releasedAt && <Box sx={{ typography: 'caption', color: 'text.disabled', mt: 0.5 }}>{fDateTime(batch.releasedAt)}</Box>}
                        </TableCell>

                        <TableCell sx={{ typography: 'caption', color: 'text.secondary' }}>{batch.note || '—'}</TableCell>
                      </TableRow>
                    );
                  })}

                  <TableNoData notFound={batches.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>

        <Grid xs={12} lg={6}>
          <Card sx={{ height: 1 }}>
            <CardHeader title="Payout Authority" subheader="How much each platform role can release without a second approver" sx={{ mb: 1 }} />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 640 }}>
                <TableHeadCustom headLabel={THRESHOLD_HEAD} rowCount={thresholds.length} />

                <TableBody>
                  {thresholds.map((item) => (
                    <TableRow key={item.id} hover>
                      <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>
                        {item.roleName}
                        {item.roleId === currentAdmin?.roleId && (
                          <Box component="span" sx={{ typography: 'caption', color: 'text.disabled' }}>
                            {' '}
                            (you)
                          </Box>
                        )}
                      </TableCell>

                      <TableCell align="right">
                        <TextField
                          size="small"
                          type="number"
                          value={item.singlePayout}
                          onChange={(event) => handleThresholdChange(item.id, 'singlePayout', event.target.value)}
                          InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
                          sx={{ width: 150 }}
                        />
                      </TableCell>

                      <TableCell align="right">
                        <TextField
                          size="small"
                          type="number"
                          value={item.dailyTotal}
                          onChange={(event) => handleThresholdChange(item.id, 'dailyTotal', event.target.value)}
                          InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
                          sx={{ width: 150 }}
                        />
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color={item.singlePayout > 0 ? 'info' : 'default'}>
                          {item.singlePayout > 0 ? `Above ${fUsd(item.singlePayout)}` : 'Always'}
                        </Label>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Scrollbar>

            <Box sx={{ p: 3, pt: 2 }}>
              <Alert severity="info">A role with a $0 limit can prepare batches but never release them.</Alert>
            </Box>
          </Card>
        </Grid>

        <Grid xs={12} lg={6}>
          <Card sx={{ height: 1 }}>
            <CardHeader title="Payout Schedules" subheader="When batches are generated and whether they release themselves" sx={{ mb: 1 }} />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 720 }}>
                <TableHeadCustom headLabel={SCHEDULE_HEAD} rowCount={schedules.length} />

                <TableBody>
                  {schedules.map((schedule) => (
                    <TableRow key={schedule.id} hover>
                      <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{schedule.name}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {PAYOUT_CADENCES.find((item) => item.value === schedule.cadence)?.label} · {schedule.day}
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{schedule.cutoff}</TableCell>

                      <TableCell sx={{ typography: 'body2' }}>{schedule.cities}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(schedule.nextRun)}</TableCell>

                      <TableCell>
                        <Switch checked={schedule.autoRelease} onChange={() => handleToggleAutoRelease(schedule)} />
                      </TableCell>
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
            color="success"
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
