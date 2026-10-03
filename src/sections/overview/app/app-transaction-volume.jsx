import dayjs from 'dayjs';
import { useMemo, useState } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { fNumber, fShortenNumber } from 'src/utils/format-number';

import { Chart, useChart, ChartLegends } from 'src/components/chart';

import { getTransactionVolumeData } from './mocks/mock-data';

const RANGE_OPTIONS = [
  { value: 7, label: 'Last 7 days' },
  { value: 30, label: 'Last 30 days' },
  { value: 90, label: 'Last 90 days' },
  { value: 'custom', label: 'Custom range' },
];

// The range implies the right granularity to plot, so a separate
// Daily/Weekly/Monthly control would just duplicate what "range" already says.
function derivePeriod(days) {
  if (days <= 31) return 'Daily';
  if (days <= 180) return 'Weekly';
  return 'Monthly';
}

export function AppTransactionVolume({ title, subheader, ...other }) {
  const theme = useTheme();

  const [range, setRange] = useState(30);
  const [customStart, setCustomStart] = useState(dayjs().subtract(14, 'day'));
  const [customEnd, setCustomEnd] = useState(dayjs());

  const rangeDays = useMemo(() => {
    if (range === 'custom') {
      const days = customEnd.diff(customStart, 'day');
      return days > 0 ? days : 1;
    }
    return range;
  }, [range, customStart, customEnd]);

  const period = derivePeriod(rangeDays);

  const chart = useMemo(() => getTransactionVolumeData(period, rangeDays), [period, rangeDays]);

  const chartColors = [theme.palette.secondary.main, theme.palette.success.main];

  const chartOptions = useChart({
    colors: chartColors,
    stroke: { width: 2.5, curve: 'smooth' },
    fill: {
      type: 'gradient',
      gradient: { opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 100] },
    },
    xaxis: { categories: chart.categories },
    yaxis: { labels: { formatter: (value) => fShortenNumber(value) } },
    tooltip: { y: { formatter: (value) => `£${fNumber(value)}` } },
  });

  return (
    <Card sx={{ height: 1 }} {...other}>
      <CardHeader
        title={title}
        subheader={subheader}
        action={
          <TextField select size="small" label="Range" value={range} onChange={(event) => setRange(event.target.value)} sx={{ minWidth: { xs: 1, sm: 150 } }}>
            {RANGE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        }
        sx={{
          mb: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          '& .MuiCardHeader-action': { m: 0, width: { xs: 1, sm: 'auto' }, mt: { xs: 2, sm: 0 } },
        }}
      />

      {range === 'custom' && (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ px: 3, mb: 2 }}>
          <DatePicker
            label="From"
            value={customStart}
            onChange={(newValue) => newValue && setCustomStart(newValue)}
            slotProps={{ textField: { size: 'small', fullWidth: true } }}
          />

          <DatePicker label="To" value={customEnd} onChange={(newValue) => newValue && setCustomEnd(newValue)} slotProps={{ textField: { size: 'small', fullWidth: true } }} />
        </Stack>
      )}

      <ChartLegends
        colors={chartOptions?.colors}
        labels={chart.series.map((item) => item.name)}
        values={chart.series.map((item) => `£${fNumber(item.data.reduce((a, b) => a + b, 0))}`)}
        sx={{ px: 3, gap: 3 }}
      />

      <Chart key={`${period}-${rangeDays}`} type="area" series={chart.series} options={chartOptions} height={320} sx={{ py: 2.5, pl: 1, pr: 2.5 }} />
    </Card>
  );
}
