import PropTypes from 'prop-types';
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
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';

import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate } from 'src/utils/format-time';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { SEASONAL_APPLIES_TO, SEASONAL_STATUS_COLOR, fSignedPct, getSeasonalStatus } from '../../cities-view/cities-config';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'name', label: 'Rule', minWidth: 200 },
  { id: 'zone', label: 'Zone', minWidth: 170 },
  { id: 'applies', label: 'Applies to', minWidth: 130 },
  { id: 'adjustment', label: 'Adjustment', align: 'right' },
  { id: 'window', label: 'Window', minWidth: 220 },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Actions', width: 110 },
];

const toDateInput = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '');

const EMPTY_RULE = { name: '', zoneId: 'all', appliesTo: 'all', adjustmentPct: 10, startDate: '', endDate: '' };

// ----------------------------------------------------------------------

function SeasonalRuleDialog({ open, currentRule, zones, onClose, onSave }) {
  const isEdit = Boolean(currentRule);
  const [values, setValues] = useState(EMPTY_RULE);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    setValues(
      currentRule
        ? {
            name: currentRule.name || '',
            zoneId: currentRule.zoneId || 'all',
            appliesTo: currentRule.appliesTo || 'all',
            adjustmentPct: currentRule.adjustmentPct ?? 0,
            startDate: toDateInput(currentRule.startDate),
            endDate: toDateInput(currentRule.endDate),
          }
        : EMPTY_RULE
    );
    setSubmitted(false);
  }, [open, currentRule]);

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  const trimmedName = values.name.trim();
  const nameError = submitted && !trimmedName;
  const datesMissing = submitted && (!values.startDate || !values.endDate);
  const datesBackwards = values.startDate && values.endDate && values.endDate < values.startDate;

  const handleSave = () => {
    setSubmitted(true);
    if (!trimmedName || !values.startDate || !values.endDate || datesBackwards) return;

    onSave(
      {
        name: trimmedName,
        zoneId: values.zoneId,
        appliesTo: values.appliesTo,
        adjustmentPct: Number(values.adjustmentPct) || 0,
        startDate: new Date(values.startDate).toISOString(),
        endDate: new Date(values.endDate).toISOString(),
      },
      { isEdit, currentRule }
    );
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>{isEdit ? `Edit ${currentRule.name}` : 'Add Seasonal Rule'}</DialogTitle>

      <DialogContent dividers>
        <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }} sx={{ pt: 1 }}>
          <TextField
            label="Rule name"
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
            error={nameError}
            helperText={nameError ? 'Rule name is required' : null}
            sx={{ gridColumn: { sm: 'span 2' } }}
          />

          <TextField select label="Zone" value={values.zoneId} onChange={(event) => setField('zoneId', event.target.value)}>
            <MenuItem value="all">Whole city</MenuItem>
            {zones.map((zone) => (
              <MenuItem key={zone.id} value={zone.id}>
                {zone.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField select label="Applies to" value={values.appliesTo} onChange={(event) => setField('appliesTo', event.target.value)}>
            {SEASONAL_APPLIES_TO.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Price adjustment"
            type="number"
            value={values.adjustmentPct}
            onChange={(event) => setField('adjustmentPct', event.target.value)}
            InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
            helperText="Negative for a discount"
          />

          <Box />

          <TextField
            label="Starts"
            type="date"
            value={values.startDate}
            onChange={(event) => setField('startDate', event.target.value)}
            InputLabelProps={{ shrink: true }}
            error={datesMissing && !values.startDate}
          />

          <TextField
            label="Ends"
            type="date"
            value={values.endDate}
            onChange={(event) => setField('endDate', event.target.value)}
            InputLabelProps={{ shrink: true }}
            error={Boolean(datesBackwards) || (datesMissing && !values.endDate)}
            helperText={datesBackwards ? 'End date must be after the start date' : null}
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSave} sx={{ px: 3 }}>
          {isEdit ? 'Save Rule' : 'Add Rule'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

SeasonalRuleDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  currentRule: PropTypes.object,
  zones: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

// ----------------------------------------------------------------------

export function CitySeasonalTab({ city, canManage, onSaveRule, onRemoveRule }) {
  const dialog = useBoolean();
  const [editingRule, setEditingRule] = useState(null);

  const rules = city.seasonalRules ?? [];
  const zones = city.zones ?? [];
  const zoneById = Object.fromEntries(zones.map((zone) => [zone.id, zone]));

  const openDialog = (rule) => {
    setEditingRule(rule);
    dialog.onTrue();
  };

  return (
    <>
      <Card>
        <CardHeader
          title="Seasonal & peak rules"
          subheader="Price adjustments that start and end on their own, per zone or across the city"
          action={
            canManage && (
              <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={() => openDialog(null)}>
                Add Rule
              </Button>
            )
          }
          sx={{ mb: 1 }}
        />

        <Scrollbar>
          <Table sx={{ minWidth: 1000 }}>
            <TableHeadCustom headLabel={TABLE_HEAD} rowCount={rules.length} />

            <TableBody>
              {rules.map((rule) => {
                const status = getSeasonalStatus(rule);
                const isDiscount = rule.adjustmentPct < 0;

                const actions = [
                  { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit rule', onClick: () => openDialog(rule) },
                  { key: 'remove', icon: 'solar:trash-bin-trash-bold', tooltip: 'Remove rule', color: 'error', onClick: () => onRemoveRule(rule) },
                ];

                return (
                  <TableRow key={rule.id} hover>
                    <TableCell sx={{ typography: 'subtitle2' }}>{rule.name}</TableCell>

                    <TableCell sx={{ typography: 'body2' }}>{rule.zoneId === 'all' ? 'Whole city' : zoneById[rule.zoneId]?.name || rule.zoneId}</TableCell>

                    <TableCell sx={{ typography: 'body2' }}>{SEASONAL_APPLIES_TO.find((item) => item.value === rule.appliesTo)?.label}</TableCell>

                    <TableCell align="right">
                      <Label variant="soft" color={isDiscount ? 'info' : 'warning'}>
                        {fSignedPct(rule.adjustmentPct)}
                      </Label>
                    </TableCell>

                    <TableCell sx={{ typography: 'body2', whiteSpace: 'nowrap' }}>
                      {fDisplayDate(rule.startDate)} → {fDisplayDate(rule.endDate)}
                    </TableCell>

                    <TableCell>
                      <Label variant="soft" color={SEASONAL_STATUS_COLOR[status] || 'default'}>
                        {status}
                      </Label>
                    </TableCell>

                    <TableCell>{canManage ? <GenericTableRowActions actions={actions} /> : <Box sx={{ typography: 'caption', color: 'text.disabled' }}>Read only</Box>}</TableCell>
                  </TableRow>
                );
              })}

              <TableNoData notFound={rules.length === 0} />
            </TableBody>
          </Table>
        </Scrollbar>

        {rules.length === 0 && (
          <Stack sx={{ px: 3, pb: 3, typography: 'body2', color: 'text.secondary' }}>No seasonal rules yet — prices follow the city’s standard commission and fees.</Stack>
        )}
      </Card>

      <SeasonalRuleDialog open={dialog.value} currentRule={editingRule} zones={zones} onClose={dialog.onFalse} onSave={onSaveRule} />
    </>
  );
}

CitySeasonalTab.propTypes = {
  city: PropTypes.object.isRequired,
  canManage: PropTypes.bool,
  onSaveRule: PropTypes.func.isRequired,
  onRemoveRule: PropTypes.func.isRequired,
};
