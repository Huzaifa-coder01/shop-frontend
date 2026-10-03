import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { ZONE_TYPES, ZONE_TYPE_MAP } from '../../cities-view/cities-config';
import { ZoneMap } from '../../cities-view/components/zone-map';

// ----------------------------------------------------------------------
// There is no drawable basemap in this project, so a fence is composed
// from a size and a position on the city canvas. The result is a real
// polygon in the same shape a map editor would produce.
// ----------------------------------------------------------------------

const SIZES = [
  { value: 'small', label: 'Small', half: 12 },
  { value: 'medium', label: 'Medium', half: 20 },
  { value: 'large', label: 'Large', half: 30 },
];

const POSITIONS = [
  ['North-west', 'North', 'North-east'],
  ['West', 'Centre', 'East'],
  ['South-west', 'South', 'South-east'],
];

const SIZE_MAP = Object.fromEntries(SIZES.map((size) => [size.value, size.half]));

export function buildPolygon(size, row, col) {
  const half = SIZE_MAP[size] ?? 20;
  const centreX = 20 + col * 30;
  const centreY = 20 + row * 30;

  const clamp = (value) => Math.max(3, Math.min(97, value));

  const left = clamp(centreX - half);
  const right = clamp(centreX + half);
  const top = clamp(centreY - half);
  const bottom = clamp(centreY + half);

  return [
    [left, top],
    [right, top],
    [right, bottom],
    [left, bottom],
  ];
}

const EMPTY_ZONE = { name: '', type: 'operating', status: 'Active', driverCoverage: 60, notes: '', size: 'medium', row: 1, col: 1 };

// ----------------------------------------------------------------------

export function CityZoneDialog({ open, currentZone, otherZones = [], onClose, onSave }) {
  const isEdit = Boolean(currentZone);

  const [values, setValues] = useState(EMPTY_ZONE);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    setValues(
      currentZone
        ? {
            name: currentZone.name || '',
            type: currentZone.type || 'operating',
            status: currentZone.status || 'Active',
            driverCoverage: currentZone.driverCoverage ?? 0,
            notes: currentZone.notes || '',
            // Editing keeps the existing fence unless the shape is changed
            size: '',
            row: null,
            col: null,
          }
        : EMPTY_ZONE
    );
    setSubmitted(false);
  }, [open, currentZone]);

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  const trimmedName = values.name.trim();
  const nameError = submitted && !trimmedName;

  const isRestricted = values.type === 'restricted';
  const hasNewShape = Boolean(values.size) && values.row != null && values.col != null;

  const polygon = hasNewShape ? buildPolygon(values.size, values.row, values.col) : currentZone?.polygon ?? buildPolygon('medium', 1, 1);

  const previewZone = { id: 'preview', name: trimmedName || 'New zone', type: values.type, status: values.status, polygon };

  const handleSave = () => {
    setSubmitted(true);
    if (!trimmedName) return;

    onSave(
      {
        name: trimmedName,
        type: values.type,
        status: values.status,
        driverCoverage: isRestricted ? 0 : Number(values.driverCoverage) || 0,
        notes: values.notes.trim(),
        polygon,
      },
      { isEdit, currentZone }
    );
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose} scroll="paper">
      <DialogTitle>{isEdit ? `Edit ${currentZone.name}` : 'Add Zone'}</DialogTitle>

      <DialogContent dividers>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
          <Stack spacing={2.5} sx={{ flex: '1 1 320px' }}>
            <TextField
              label="Zone name"
              value={values.name}
              onChange={(event) => setField('name', event.target.value)}
              error={nameError}
              helperText={nameError ? 'Zone name is required' : null}
            />

            <TextField select label="Zone type" value={values.type} onChange={(event) => setField('type', event.target.value)} helperText={ZONE_TYPE_MAP[values.type]?.description}>
              {ZONE_TYPES.map((type) => (
                <MenuItem key={type.value} value={type.value}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon={type.icon} width={18} sx={{ color: `${type.color}.main` }} />
                    {type.label}
                  </Stack>
                </MenuItem>
              ))}
            </TextField>

            <TextField select label="Status" value={values.status} onChange={(event) => setField('status', event.target.value)}>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Paused">Paused</MenuItem>
            </TextField>

            {!isRestricted && (
              <Box>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  Driver coverage
                </Typography>

                <Stack direction="row" spacing={2} alignItems="center">
                  <Slider value={Number(values.driverCoverage)} onChange={(event, value) => setField('driverCoverage', value)} min={0} max={100} sx={{ flexGrow: 1 }} />

                  <TextField
                    value={values.driverCoverage}
                    onChange={(event) => setField('driverCoverage', event.target.value)}
                    type="number"
                    size="small"
                    sx={{ width: 108 }}
                    InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
                  />
                </Stack>

                <Typography variant="caption" color="text.secondary">
                  How much of this fence drivers actually cover.
                </Typography>
              </Box>
            )}

            <TextField label="Notes" value={values.notes} onChange={(event) => setField('notes', event.target.value)} multiline minRows={2} />
          </Stack>

          <Stack spacing={2} sx={{ flex: '1 1 340px' }}>
            <Box>
              <Typography variant="subtitle2">Fence</Typography>

              <Typography variant="caption" color="text.secondary">
                {isEdit && !hasNewShape ? 'Keeping the current fence — pick a size and position to redraw it.' : 'Pick a size and where it sits in the city.'}
              </Typography>
            </Box>

            <TextField select size="small" label="Size" value={values.size} onChange={(event) => setField('size', event.target.value)}>
              {SIZES.map((size) => (
                <MenuItem key={size.value} value={size.value}>
                  {size.label}
                </MenuItem>
              ))}
            </TextField>

            <Box sx={{ display: 'grid', gap: 0.75, gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {POSITIONS.map((rowLabels, rowIndex) =>
                rowLabels.map((label, colIndex) => {
                  const isActive = values.row === rowIndex && values.col === colIndex;

                  return (
                    <Button
                      key={label}
                      size="small"
                      variant={isActive ? 'contained' : 'outlined'}
                      color={isActive ? 'primary' : 'inherit'}
                      onClick={() => setValues((prev) => ({ ...prev, row: rowIndex, col: colIndex, size: prev.size || 'medium' }))}
                      sx={{ minWidth: 0, px: 0.5, typography: 'caption' }}
                    >
                      {label}
                    </Button>
                  );
                })
              )}
            </Box>

            <ZoneMap zones={[...otherZones, previewZone]} selectedZoneId="preview" height={240} showLegend={false} />
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSave} sx={{ px: 3 }}>
          {isEdit ? 'Save Zone' : 'Add Zone'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

CityZoneDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  currentZone: PropTypes.object,
  otherZones: PropTypes.array,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};
