import dayjs from 'dayjs';
import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import CardHeader from '@mui/material/CardHeader';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { varAlpha } from 'src/theme/styles';
import { fNumber } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';

import { getVirtualCardsOverviewData } from './mocks/mock-data';

const RANGE_OPTIONS = [
  { value: 7, label: 'Last 7 days' },
  { value: 30, label: 'Last 30 days' },
  { value: 90, label: 'Last 90 days' },
  { value: 'custom', label: 'Custom range' },
];

function StatTile({ icon, color, label, value }) {
  return (
    <Box
      sx={{
        p: 2,
        textAlign: 'center',
        borderRadius: 1.5,
        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          mx: 'auto',
          mb: 1,
          display: 'flex',
          borderRadius: '50%',
          alignItems: 'center',
          justifyContent: 'center',
          color: `${color}.dark`,
          bgcolor: (theme) => varAlpha(theme.vars.palette[color].mainChannel, 0.16),
        }}
      >
        <Iconify icon={icon} width={20} />
      </Box>

      <Box sx={{ typography: 'h5' }}>{value}</Box>
      <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{label}</Box>
    </Box>
  );
}

export function AppVirtualCardsOverview({ title, subheader, ...other }) {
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

  const data = useMemo(() => getVirtualCardsOverviewData(rangeDays), [rangeDays]);

  return (
    <Card {...other}>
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
          mb: range === 'custom' ? 2 : 3,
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

      <Box sx={{ px: 3, pb: 3, display: 'grid', gap: 2, gridTemplateColumns: 'repeat(2, 1fr)' }}>
        <StatTile icon="solar:card-bold" color="primary" label="Cards issued" value={fNumber(data.issued)} />
        <StatTile icon="solar:forbidden-circle-bold" color="info" label="Frozen" value={fNumber(data.frozen)} />
        <StatTile icon="solar:close-circle-bold" color="error" label="Expired" value={fNumber(data.expired)} />
        <StatTile icon="solar:wallet-money-bold" color="success" label="Spend" value={`£${fNumber(data.spend)}`} />
      </Box>
    </Card>
  );
}
