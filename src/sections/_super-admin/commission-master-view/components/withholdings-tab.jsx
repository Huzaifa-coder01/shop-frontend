import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate } from 'src/utils/format-time';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { useCurrentAdmin } from 'src/sections/_super-admin/admin-users-view/use-current-admin';

import { WITHHOLDING_STATUS_COLOR, WITHHOLDING_TYPES, WITHHOLDING_TYPE_MAP, fUsd } from '../commission-master-config';
import { getWithholdings, saveWithholdings } from '../mocks/mock-finance';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'entity', label: 'Held Against', minWidth: 220 },
  { id: 'city', label: 'City', minWidth: 110 },
  { id: 'type', label: 'Type', minWidth: 130 },
  { id: 'amount', label: 'Amount', align: 'right', minWidth: 120 },
  { id: 'reason', label: 'Reason', minWidth: 300 },
  { id: 'applied', label: 'Applied', minWidth: 130 },
  { id: 'release', label: 'Releases', minWidth: 130 },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Actions', width: 110 },
];

const EMPTY = { entityType: 'Owner', entityName: '', entityRef: '', city: '', type: 'Hold', amount: 0, reason: '' };

// ----------------------------------------------------------------------

function WithholdingDialog({ open, onClose, onSave }) {
  const [values, setValues] = useState(EMPTY);

  const setField = (key) => (event) => setValues((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSave = () => {
    onSave({ ...values, amount: Number(values.amount) || 0 });
    setValues(EMPTY);
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>Withhold funds</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ pt: 1, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField select label="Against" value={values.entityType} onChange={setField('entityType')}>
            <MenuItem value="Owner">Property owner</MenuItem>
            <MenuItem value="Driver">Driver</MenuItem>
          </TextField>

          <TextField select label="Type" value={values.type} onChange={setField('type')}>
            {WITHHOLDING_TYPES.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                {type.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField label="Name" value={values.entityName} onChange={setField('entityName')} />

          <TextField label="Reference" value={values.entityRef} onChange={setField('entityRef')} placeholder="OW-2210" />

          <TextField label="City" value={values.city} onChange={setField('city')} />

          <TextField
            label="Amount"
            type="number"
            value={values.amount}
            onChange={setField('amount')}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
          />

          <TextField label="Reason" value={values.reason} onChange={setField('reason')} multiline minRows={2} sx={{ gridColumn: { sm: '1 / -1' } }} />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" disabled={!values.entityName.trim() || !values.amount} onClick={handleSave} sx={{ px: 3 }}>
          Withhold
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ----------------------------------------------------------------------

export function WithholdingsTab() {
  const dialog = useBoolean();
  const currentAdmin = useCurrentAdmin();

  const [withholdings, setWithholdings] = useState(getWithholdings);

  const persist = (next) => {
    setWithholdings(next);
    saveWithholdings(next);
  };

  const totals = useMemo(
    () =>
      withholdings.reduce(
        (acc, item) => {
          if (item.status === 'Active') {
            acc.active += item.amount;
            if (item.type === 'Hold') acc.held += item.amount;
            if (item.type === 'Penalty') acc.penalties += item.amount;
          }
          if (item.status === 'Applied') acc.deducted += item.amount;
          return acc;
        },
        { active: 0, held: 0, penalties: 0, deducted: 0 }
      ),
    [withholdings]
  );

  const handleRelease = (item) => {
    persist(withholdings.map((entry) => (entry.id === item.id ? { ...entry, status: 'Released', releaseAt: new Date().toISOString() } : entry)));
    toast.success(`${fUsd(item.amount)} released back to ${item.entityName}`);
  };

  const handleApply = (item) => {
    persist(withholdings.map((entry) => (entry.id === item.id ? { ...entry, status: 'Applied' } : entry)));
    toast.success(`${fUsd(item.amount)} deducted from ${item.entityName}`);
  };

  const handleCreate = (values) => {
    const created = {
      ...values,
      id: `WH-${Date.now().toString().slice(-4)}`,
      status: 'Active',
      appliedAt: new Date().toISOString(),
      releaseAt: null,
      appliedBy: currentAdmin?.name,
    };

    persist([created, ...withholdings]);
    toast.success(`${fUsd(created.amount)} withheld from ${created.entityName}`);
  };

  return (
    <>
      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Currently Withheld', total: totals.active, format: 'currency', icon: 'solar:lock-bold', color: 'warning' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'On Hold', total: totals.held, format: 'currency', icon: 'solar:pause-circle-bold', color: 'info' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Penalties', total: totals.penalties, format: 'currency', icon: 'solar:danger-triangle-bold', color: 'error' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Deducted', total: totals.deducted, format: 'currency', icon: 'solar:bill-cross-bold', color: 'secondary' }} />
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader
              title="Withheld funds, penalties & deductions"
              subheader="Money the platform is holding back from owners and drivers"
              action={
                <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={dialog.onTrue}>
                  Withhold Funds
                </Button>
              }
              sx={{ mb: 1 }}
            />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 1300 }}>
                <TableHeadCustom headLabel={TABLE_HEAD} rowCount={withholdings.length} />

                <TableBody>
                  {withholdings.map((item) => {
                    const type = WITHHOLDING_TYPE_MAP[item.type];
                    const isActive = item.status === 'Active';

                    const actions = [
                      { key: 'release', icon: 'solar:play-circle-bold', tooltip: 'Release back to them', color: 'success', onClick: () => handleRelease(item) },
                      { key: 'apply', icon: 'solar:bill-cross-bold', tooltip: 'Apply as a deduction', color: 'error', onClick: () => handleApply(item) },
                    ];

                    return (
                      <TableRow key={item.id} hover>
                        <TableCell>
                          <Box sx={{ typography: 'subtitle2' }}>{item.entityName}</Box>
                          <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                            {item.entityType} · {item.entityRef}
                          </Box>
                        </TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{item.city}</TableCell>

                        <TableCell>
                          <Label variant="soft" color={type?.color || 'default'} startIcon={<Iconify icon={type?.icon} />}>
                            {item.type}
                          </Label>
                        </TableCell>

                        <TableCell align="right" sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>
                          {fUsd(item.amount)}
                        </TableCell>

                        <TableCell sx={{ typography: 'body2', color: 'text.secondary' }}>{item.reason}</TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {fDisplayDate(item.appliedAt)}
                          <Box sx={{ typography: 'caption', color: 'text.disabled' }}>by {item.appliedBy}</Box>
                        </TableCell>

                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{item.releaseAt ? fDisplayDate(item.releaseAt) : '—'}</TableCell>

                        <TableCell>
                          <Label variant="soft" color={WITHHOLDING_STATUS_COLOR[item.status] || 'default'}>
                            {item.status}
                          </Label>
                        </TableCell>

                        <TableCell>{isActive ? <GenericTableRowActions actions={actions} /> : <Box sx={{ typography: 'caption', color: 'text.disabled' }}>Closed</Box>}</TableCell>
                      </TableRow>
                    );
                  })}

                  <TableNoData notFound={withholdings.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>

      <WithholdingDialog open={dialog.value} onClose={dialog.onFalse} onSave={handleCreate} />
    </>
  );
}
