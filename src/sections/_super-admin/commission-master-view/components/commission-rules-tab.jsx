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
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate, fDateTime } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { getCities } from 'src/sections/_super-admin/cities-view/mocks/mock-cities';

import { CATEGORY_OPTIONS, COMMISSION_SCOPE_MAP, DEFAULT_COMMISSION_RULE, fPct, fUsd, getRuleStatus, resolveCommission } from '../commission-master-config';
import { getCommissionHistory, getCommissionRules, newRuleId, pushCommissionHistory, saveCommissionRules } from '../mocks/mock-finance';

import { CommissionRuleFormDialog } from './commission-master-form';
import { CommissionMasterStatsCards } from './commission-master-stats-cards';
import { CommissionRuleTableRow } from './commission-master-table-row';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'scope', label: 'Applies to', minWidth: 240 },
  { id: 'value', label: 'Rate', minWidth: 110 },
  { id: 'effective', label: 'Effective', minWidth: 170 },
  { id: 'status', label: 'Status', minWidth: 110 },
  { id: 'note', label: 'Note', minWidth: 240 },
  { id: 'action', label: 'Actions', width: 110 },
];

const HISTORY_HEAD = [
  { id: 'scope', label: 'Rule', minWidth: 200 },
  { id: 'field', label: 'What changed', minWidth: 130 },
  { id: 'change', label: 'From → to', minWidth: 160 },
  { id: 'effective', label: 'Effective from', minWidth: 140 },
  { id: 'by', label: 'Changed by', minWidth: 150 },
  { id: 'at', label: 'Recorded', minWidth: 170 },
  { id: 'note', label: 'Reason', minWidth: 220 },
];

// ----------------------------------------------------------------------
// Shows which rule actually wins for a given booking. Owner beats city,
// city beats category, category beats global.
// ----------------------------------------------------------------------

function RateResolver({ rules }) {
  const cities = useMemo(() => getCities(), []);
  const owners = useMemo(() => rules.filter((rule) => rule.scopeType === 'owner'), [rules]);

  const [category, setCategory] = useState('stays');
  const [cityId, setCityId] = useState(cities[0]?.id ?? '');
  const [ownerId, setOwnerId] = useState('');

  const winner = resolveCommission(rules, { category, cityId, ownerId: ownerId || undefined });
  const scope = winner ? COMMISSION_SCOPE_MAP[winner.scopeType] : null;

  return (
    <Card sx={{ height: 1 }}>
      <CardHeader title="Which rate applies?" subheader="Most specific live rule wins: owner → city → category → global" />

      <Stack spacing={2.5} sx={{ p: 3 }}>
        <TextField select size="small" label="Category" value={category} onChange={(event) => setCategory(event.target.value)}>
          {CATEGORY_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField select size="small" label="City" value={cityId} onChange={(event) => setCityId(event.target.value)}>
          {cities.map((city) => (
            <MenuItem key={city.id} value={city.id}>
              {city.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField select size="small" label="Owner" value={ownerId} onChange={(event) => setOwnerId(event.target.value)}>
          <MenuItem value="">Any owner</MenuItem>
          {owners.map((rule) => (
            <MenuItem key={rule.targetId} value={rule.targetId}>
              {rule.targetLabel}
            </MenuItem>
          ))}
        </TextField>

        {winner ? (
          <Alert severity="success" icon={<Iconify icon="solar:sale-bold" />}>
            <Box sx={{ typography: 'h6' }}>{winner.commissionType === 'percentage' ? fPct(winner.value) : fUsd(winner.value)}</Box>
            <Box sx={{ typography: 'body2' }}>
              from <strong>{scope?.short}</strong> rule — {winner.targetLabel}
              {winner.minFee > 0 ? ` · minimum ${fUsd(winner.minFee)}` : ''}
            </Box>
          </Alert>
        ) : (
          <Alert severity="warning">No live rule matches — bookings would fall through with no commission.</Alert>
        )}
      </Stack>
    </Card>
  );
}

// ----------------------------------------------------------------------

export function CommissionRulesTab() {
  const formDialog = useBoolean();

  const [rules, setRules] = useState(getCommissionRules);
  const [history, setHistory] = useState(getCommissionHistory);
  const [editingRule, setEditingRule] = useState(null);

  const persist = (next) => {
    setRules(next);
    saveCommissionRules(next);
  };

  const recordChange = (entry) => {
    pushCommissionHistory(entry);
    setHistory(getCommissionHistory());
  };

  const handleAdd = () => {
    setEditingRule(null);
    formDialog.onTrue();
  };

  const handleEdit = (row) => {
    setEditingRule(row);
    formDialog.onTrue();
  };

  const handleToggle = (row) => {
    persist(rules.map((rule) => (rule.id === row.id ? { ...rule, enabled: !rule.enabled } : rule)));

    recordChange({
      ruleId: row.id,
      scopeLabel: `${COMMISSION_SCOPE_MAP[row.scopeType]?.short} · ${row.targetLabel}`,
      field: 'Status',
      from: row.enabled ? 'Enabled' : 'Disabled',
      to: row.enabled ? 'Disabled' : 'Enabled',
      effectiveFrom: new Date().toISOString(),
      changedBy: 'Sarah Whitfield',
      note: '',
    });

    toast.success(`${row.targetLabel} rule ${row.enabled ? 'disabled' : 'enabled'}`);
  };

  const handleSave = (payload) => {
    // One live rule per scope+target — overlapping windows would make the
    // winning rate ambiguous.
    const clashes = rules.some(
      (rule) =>
        rule.id !== editingRule?.id && rule.scopeType === payload.scopeType && rule.targetId === payload.targetId && rule.enabled && !rule.effectiveTo && !payload.effectiveTo
    );

    if (clashes) {
      const scopeLabel = COMMISSION_SCOPE_MAP[payload.scopeType]?.label ?? payload.scopeType;
      return { ok: false, error: `An open-ended ${scopeLabel} rule already covers ${payload.targetLabel}. Give one of them an end date.` };
    }

    if (editingRule) {
      persist(rules.map((rule) => (rule.id === editingRule.id ? { ...rule, ...payload } : rule)));

      if (payload.value !== editingRule.value) {
        recordChange({
          ruleId: editingRule.id,
          scopeLabel: `${COMMISSION_SCOPE_MAP[payload.scopeType]?.short} · ${payload.targetLabel}`,
          field: 'Rate',
          from: editingRule.commissionType === 'percentage' ? fPct(editingRule.value) : fUsd(editingRule.value),
          to: payload.commissionType === 'percentage' ? fPct(payload.value) : fUsd(payload.value),
          effectiveFrom: payload.effectiveFrom,
          changedBy: 'Sarah Whitfield',
          note: payload.note,
        });
      }

      toast.success(`${payload.targetLabel} rule updated`);
      return { ok: true };
    }

    const created = { ...payload, id: newRuleId(), createdBy: 'Sarah Whitfield' };
    persist([created, ...rules]);

    recordChange({
      ruleId: created.id,
      scopeLabel: `${COMMISSION_SCOPE_MAP[created.scopeType]?.short} · ${created.targetLabel}`,
      field: 'Rule created',
      from: '—',
      to: created.commissionType === 'percentage' ? fPct(created.value) : fUsd(created.value),
      effectiveFrom: created.effectiveFrom,
      changedBy: 'Sarah Whitfield',
      note: created.note,
    });

    toast.success(`${created.targetLabel} rule created`);
    return { ok: true };
  };

  const liveCount = rules.filter((rule) => getRuleStatus(rule) === 'Active').length;
  const scheduledCount = rules.filter((rule) => getRuleStatus(rule) === 'Scheduled').length;

  // The rate everything falls back to when nothing more specific applies
  const globalRule = rules.find((rule) => rule.scopeType === 'global' && getRuleStatus(rule) === 'Active');

  const kpis = [
    { title: 'Commission Rules', total: rules.length, icon: 'solar:sale-bold', color: 'info' },
    { title: 'Live Now', total: liveCount, icon: 'solar:check-circle-bold', color: 'success' },
    { title: 'Scheduled', total: scheduledCount, icon: 'solar:calendar-mark-bold', color: scheduledCount ? 'warning' : 'success' },
    {
      title: 'Global Baseline',
      display: globalRule ? (globalRule.commissionType === 'percentage' ? fPct(globalRule.value) : fUsd(globalRule.value)) : '—',
      icon: 'solar:global-bold',
      color: 'secondary',
    },
  ];

  return (
    <>
      <CommissionMasterStatsCards items={kpis} />

      <Grid container spacing={3} sx={{ mt: 0 }}>
        <Grid xs={12} lg={8}>
          <Card sx={{ height: 1 }}>
            <CardHeader
              title="Commission Rules"
              subheader={`${liveCount} live${scheduledCount ? `, ${scheduledCount} scheduled` : ''} — global, category, city and per-owner`}
              action={
                <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleAdd}>
                  Add Rule
                </Button>
              }
              sx={{ mb: 1 }}
            />

            <Scrollbar>
              <Table sx={{ minWidth: 1000 }}>
                <TableHeadCustom headLabel={TABLE_HEAD} rowCount={rules.length} />

                <TableBody>
                  {rules.map((rule) => (
                    <CommissionRuleTableRow key={rule.id} row={rule} onEdit={handleEdit} onToggle={handleToggle} />
                  ))}

                  <TableNoData notFound={rules.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>

        <Grid xs={12} lg={4}>
          <RateResolver rules={rules} />
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader title="Change History" subheader="Every rate change, who made it and when it takes effect" sx={{ mb: 1 }} />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 1100 }}>
                <TableHeadCustom headLabel={HISTORY_HEAD} rowCount={history.length} />

                <TableBody>
                  {history.map((entry) => (
                    <TableRow key={entry.id} hover>
                      <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{entry.scopeLabel}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{entry.field}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <Stack direction="row" spacing={0.75} alignItems="center">
                          <Box sx={{ color: 'text.disabled' }}>{entry.from}</Box>
                          <Iconify icon="eva:arrow-forward-fill" width={14} sx={{ color: 'text.disabled' }} />
                          <Box sx={{ typography: 'subtitle2' }}>{entry.to}</Box>
                        </Stack>
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <Label variant="soft" color={new Date(entry.effectiveFrom) > new Date() ? 'info' : 'default'}>
                          {fDisplayDate(entry.effectiveFrom)}
                        </Label>
                      </TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{entry.changedBy}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap', color: 'text.secondary' }}>{fDateTime(entry.changedAt)}</TableCell>

                      <TableCell sx={{ typography: 'body2', color: 'text.secondary' }}>{entry.note || '—'}</TableCell>
                    </TableRow>
                  ))}

                  <TableNoData notFound={history.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>

      <CommissionRuleFormDialog
        open={formDialog.value}
        mode={editingRule ? 'edit' : 'add'}
        initialValues={editingRule || DEFAULT_COMMISSION_RULE}
        onClose={formDialog.onFalse}
        onSave={handleSave}
        onExited={() => setEditingRule(null)}
      />
    </>
  );
}
