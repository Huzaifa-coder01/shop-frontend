import { useEffect, useState } from 'react';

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
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { TAX_APPLIES_TO, fPct, fUsd } from '../commission-master-config';
import { getFeeConfig, saveFeeConfig } from '../mocks/mock-finance';

import { CommissionMasterStatsCards } from './commission-master-stats-cards';

// ----------------------------------------------------------------------

const TAX_HEAD = [
  { id: 'name', label: 'Tax', minWidth: 200 },
  { id: 'country', label: 'Country' },
  { id: 'rate', label: 'Rate', align: 'right' },
  { id: 'appliesTo', label: 'Applies to', minWidth: 170 },
  { id: 'registration', label: 'Registration', minWidth: 160 },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Actions', width: 110 },
];

const pct = { endAdornment: <InputAdornment position="end">%</InputAdornment> };
const usd = { startAdornment: <InputAdornment position="start">$</InputAdornment> };

const EMPTY_TAX = { name: '', country: '', rate: 0, appliesTo: 'commission', registrationId: '', enabled: true };

// ----------------------------------------------------------------------

function TaxDialog({ open, currentTax, onClose, onSave }) {
  const [values, setValues] = useState(EMPTY_TAX);

  useEffect(() => {
    if (open) setValues(currentTax || EMPTY_TAX);
  }, [open, currentTax]);

  const setField = (key) => (event) => setValues((prev) => ({ ...prev, [key]: event.target.value }));

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <DialogTitle>{currentTax ? `Edit ${currentTax.name}` : 'Add Tax'}</DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField label="Name" value={values.name} onChange={setField('name')} fullWidth />

          <TextField label="Country Code" value={values.country} onChange={setField('country')} fullWidth inputProps={{ maxLength: 2 }} />

          <TextField label="Rate" type="number" value={values.rate} onChange={setField('rate')} fullWidth InputProps={pct} />

          <TextField select label="Applies To" value={values.appliesTo} onChange={setField('appliesTo')} fullWidth>
            {TAX_APPLIES_TO.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField label="Registration ID" value={values.registrationId} onChange={setField('registrationId')} fullWidth />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          disabled={!values.name.trim()}
          onClick={() => {
            onSave({ ...values, rate: Number(values.rate) || 0, country: values.country.toUpperCase() });
            onClose();
          }}
          sx={{ px: 3 }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ----------------------------------------------------------------------

export function FeesTaxTab() {
  const dialog = useBoolean();

  const [config, setConfig] = useState(getFeeConfig);
  const [editingTax, setEditingTax] = useState(null);

  const persist = (next) => {
    setConfig(next);
    saveFeeConfig(next);
  };

  const setFeeField = (key) => (event) => setConfig((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSaveFees = () => {
    const next = {
      ...config,
      serviceFeePct: Number(config.serviceFeePct) || 0,
      serviceFeeCap: Number(config.serviceFeeCap) || 0,
      bookingFee: Number(config.bookingFee) || 0,
      cancellationFeePct: Number(config.cancellationFeePct) || 0,
      paymentProcessingPct: Number(config.paymentProcessingPct) || 0,
      paymentProcessingFlat: Number(config.paymentProcessingFlat) || 0,
    };

    persist(next);
    toast.success('Fee configuration saved');
  };

  const handleSaveTax = (tax) => {
    const taxes = editingTax
      ? config.taxes.map((item) => (item.id === editingTax.id ? { ...item, ...tax } : item))
      : [...config.taxes, { ...tax, id: `TAX-${Date.now().toString().slice(-5)}` }];

    persist({ ...config, taxes });
    toast.success(editingTax ? `${tax.name} updated` : `${tax.name} added`);
  };

  const handleToggleTax = (tax) => {
    persist({ ...config, taxes: config.taxes.map((item) => (item.id === tax.id ? { ...item, enabled: !item.enabled } : item)) });
    toast.success(`${tax.name} ${tax.enabled ? 'disabled' : 'enabled'}`);
  };

  // What the platform keeps on a sample booking, before tax
  const sampleBooking = 1000;
  const sampleServiceFee = Math.min((sampleBooking * (Number(config.serviceFeePct) || 0)) / 100, Number(config.serviceFeeCap) || Infinity);
  const sampleProcessing = (sampleBooking * (Number(config.paymentProcessingPct) || 0)) / 100 + (Number(config.paymentProcessingFlat) || 0);

  const activeTaxes = config.taxes.filter((tax) => tax.enabled);
  const highestTax = activeTaxes.reduce((max, tax) => Math.max(max, Number(tax.rate) || 0), 0);

  const kpis = [
    { title: 'Service Fee', display: fPct(config.serviceFeePct), icon: 'solar:bill-list-bold', color: 'info' },
    { title: 'Booking Fee', total: Number(config.bookingFee) || 0, format: 'currency', icon: 'solar:tag-price-bold', color: 'secondary' },
    { title: 'Active Taxes', total: activeTaxes.length, icon: 'solar:document-text-bold', color: 'success' },
    { title: 'Highest Tax Rate', display: fPct(highestTax), icon: 'solar:chart-bold', color: highestTax >= 20 ? 'warning' : 'success' },
  ];

  return (
    <>
      <CommissionMasterStatsCards items={kpis} />

      <Grid container spacing={3} sx={{ mt: 0 }}>
        <Grid xs={12} md={6}>
          <Card sx={{ height: 1 }}>
            <CardHeader title="Platform Fees" subheader="Charged on top of commission" />

            <Stack spacing={2.5} sx={{ p: 3 }}>
              <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: '1fr', sm: 'repeat(2, 1fr)' }}>
                <TextField label="Service Fee" type="number" size="small" value={config.serviceFeePct} onChange={setFeeField('serviceFeePct')} InputProps={pct} />

                <TextField
                  label="Service Fee Cap"
                  type="number"
                  size="small"
                  value={config.serviceFeeCap}
                  onChange={setFeeField('serviceFeeCap')}
                  InputProps={usd}
                  helperText="Per booking"
                />

                <TextField label="Booking Fee" type="number" size="small" value={config.bookingFee} onChange={setFeeField('bookingFee')} InputProps={usd} />

                <TextField label="Cancellation Fee" type="number" size="small" value={config.cancellationFeePct} onChange={setFeeField('cancellationFeePct')} InputProps={pct} />

                <TextField
                  label="Processing Rate"
                  type="number"
                  size="small"
                  value={config.paymentProcessingPct}
                  onChange={setFeeField('paymentProcessingPct')}
                  InputProps={pct}
                  helperText="What gateways charge us"
                />

                <TextField
                  label="Processing Flat"
                  type="number"
                  size="small"
                  value={config.paymentProcessingFlat}
                  onChange={setFeeField('paymentProcessingFlat')}
                  InputProps={usd}
                />
              </Box>

              <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
                <Box sx={{ typography: 'subtitle2', mb: 1 }}>On a {fUsd(sampleBooking)} booking</Box>

                <Stack spacing={0.5} sx={{ typography: 'body2', color: 'text.secondary' }}>
                  <Stack direction="row" justifyContent="space-between">
                    <span>Service Fee</span>
                    <span>{fUsd(sampleServiceFee)}</span>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between">
                    <span>Booking Fee</span>
                    <span>{fUsd(config.bookingFee)}</span>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between" sx={{ color: 'error.main' }}>
                    <span>Gateway Cost</span>
                    <span>−{fUsd(sampleProcessing)}</span>
                  </Stack>
                </Stack>
              </Box>

              <Button variant="contained" onClick={handleSaveFees} sx={{ alignSelf: 'flex-start', px: 3 }}>
                Save Fees
              </Button>
            </Stack>
          </Card>
        </Grid>

        <Grid xs={12} md={6}>
          <Card sx={{ height: 1 }}>
            <CardHeader
              title="Tax Configuration"
              subheader="Per country, applied to commission, fees or the whole booking"
              action={
                <Button
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" />}
                  onClick={() => {
                    setEditingTax(null);
                    dialog.onTrue();
                  }}
                >
                  Add Tax
                </Button>
              }
              sx={{ mb: 1 }}
            />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 820 }}>
                <TableHeadCustom headLabel={TAX_HEAD} rowCount={config.taxes.length} />

                <TableBody>
                  {config.taxes.map((tax) => (
                    <TableRow key={tax.id} hover>
                      <TableCell sx={{ typography: 'subtitle2' }}>{tax.name}</TableCell>

                      <TableCell>{tax.country}</TableCell>

                      <TableCell align="right">{fPct(tax.rate)}</TableCell>

                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{TAX_APPLIES_TO.find((item) => item.value === tax.appliesTo)?.label}</TableCell>

                      <TableCell sx={{ typography: 'caption', color: 'text.secondary' }}>{tax.registrationId || '—'}</TableCell>

                      <TableCell>
                        <Label variant="soft" color={tax.enabled ? 'success' : 'default'}>
                          {tax.enabled ? 'Active' : 'Off'}
                        </Label>
                      </TableCell>

                      <TableCell>
                        <GenericTableRowActions
                          actions={[
                            {
                              key: 'edit',
                              icon: 'solar:pen-bold',
                              tooltip: 'Edit tax',
                              onClick: () => {
                                setEditingTax(tax);
                                dialog.onTrue();
                              },
                            },
                            {
                              key: 'toggle',
                              icon: tax.enabled ? 'solar:pause-circle-bold' : 'solar:play-circle-bold',
                              tooltip: tax.enabled ? 'Disable' : 'Enable',
                              color: tax.enabled ? 'warning' : 'success',
                              onClick: () => handleToggleTax(tax),
                            },
                          ]}
                        />
                      </TableCell>
                    </TableRow>
                  ))}

                  <TableNoData notFound={config.taxes.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>

      <TaxDialog open={dialog.value} currentTax={editingTax} onClose={dialog.onFalse} onSave={handleSaveTax} />
    </>
  );
}
