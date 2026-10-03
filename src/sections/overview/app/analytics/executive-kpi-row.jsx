import PropTypes from 'prop-types';
import { useCallback, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Popover from '@mui/material/Popover';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { usePopover } from 'src/components/custom-popover';
import { Iconify } from 'src/components/iconify';

import { AppKpiCard } from '../app-kpi-card';
import { AVAILABLE_KPI_WIDGETS, DEFAULT_KPI_KEYS } from '../mocks/mock-analytics';

export function ExecutiveKpiRow({ values, defaultKeys = DEFAULT_KPI_KEYS }) {
  const popover = usePopover();

  const [selected, setSelected] = useState(defaultKeys);

  const toggle = useCallback((key) => {
    setSelected((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));
  }, []);

  const shown = AVAILABLE_KPI_WIDGETS.filter((widget) => selected.includes(widget.key));

  return (
    <>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Box>
          <Typography variant="h6">Executive Summary</Typography>
          <Typography variant="body2" color="text.secondary">
            {shown.length} of {AVAILABLE_KPI_WIDGETS.length} widgets on display
          </Typography>
        </Box>

        <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:settings-bold" width={18} />} onClick={popover.onOpen}>
          Choose KPIs
        </Button>
      </Stack>

      <Grid container spacing={{ xs: 2, md: 3 }}>
        {shown.map((widget) => {
          const value = values[widget.key];

          return (
            <Grid key={widget.key} xs={12} sm={6} md={4}>
              <AppKpiCard
                item={{
                  ...value,
                  title: widget.label,
                  icon: widget.icon,
                  color: widget.color,
                  href: widget.href,
                  moduleLabel: widget.moduleLabel,
                }}
              />
            </Grid>
          );
        })}

        {!shown.length && (
          <Grid xs={12}>
            <Box sx={{ p: 4, textAlign: 'center', borderRadius: 2, bgcolor: 'background.neutral' }}>
              <Typography variant="body2" color="text.secondary">
                No widgets selected — use “Choose KPIs” to pick what matters to you.
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>

      <Popover
        open={!!popover.open}
        anchorEl={popover.open}
        onClose={popover.onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { p: 2, width: 280 } } }}
      >
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Widgets on this dashboard
        </Typography>

        <Stack>
          {AVAILABLE_KPI_WIDGETS.map((widget) => (
            <FormControlLabel
              key={widget.key}
              control={<Checkbox size="small" checked={selected.includes(widget.key)} onChange={() => toggle(widget.key)} />}
              label={<Typography variant="body2">{widget.label}</Typography>}
            />
          ))}
        </Stack>

        <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
          <Button size="small" onClick={() => setSelected(AVAILABLE_KPI_WIDGETS.map((widget) => widget.key))}>
            Select all
          </Button>

          <Button size="small" color="inherit" onClick={() => setSelected(defaultKeys)}>
            Reset
          </Button>
        </Stack>
      </Popover>
    </>
  );
}

ExecutiveKpiRow.propTypes = {
  // Keyed by widget key — each value is an AppKpiCard `item` without its label
  values: PropTypes.object.isRequired,
  defaultKeys: PropTypes.arrayOf(PropTypes.string),
};
