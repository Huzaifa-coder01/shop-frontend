import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { fShortenNumber } from 'src/utils/format-number';

import { Scrollbar } from 'src/components/scrollbar';

import { COHORT_RETENTION } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------
// A cohort table rather than a chart: each row is the month a customer
// first booked, each column how many of them were still booking N months
// later. Colour carries the value so the shape reads before the numbers.
// ----------------------------------------------------------------------

const CELL = { width: 68, height: 44 };

export function CohortRetentionCard({ sx, ...other }) {
  const theme = useTheme();

  const change = COHORT_RETENTION.repeatRate - COHORT_RETENTION.previousRepeatRate;

  // Strongest retention is the most saturated; an empty future month is blank
  const cellSx = (value) => {
    if (value == null) return { bgcolor: 'transparent', color: 'text.disabled' };

    const intensity = Math.min(1, value / 100);

    return {
      bgcolor: alpha(theme.palette.success.main, 0.08 + intensity * 0.72),
      color: intensity > 0.55 ? theme.palette.common.white : theme.palette.text.primary,
    };
  };

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader title="Cohort Retention" subheader="How many of each month's new customers were still booking later" />
      <Stack direction="row" spacing={4} sx={{ px: 3, pt: 3 }}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Repeat booking rate
          </Typography>
          <Typography variant="h5">{COHORT_RETENTION.repeatRate}%</Typography>
          <Typography variant="caption" color={change >= 0 ? 'success.main' : 'error.main'}>
            {change >= 0 ? '+' : ''}
            {change.toFixed(1)} pts vs last period
          </Typography>
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Bookings per customer
          </Typography>
          <Typography variant="h5">{COHORT_RETENTION.averageBookingsPerCustomer}</Typography>
          <Typography variant="caption" color="text.secondary">
            lifetime average
          </Typography>
        </Box>
      </Stack>
      <Scrollbar sx={{ p: 3 }}>
        <Box sx={{ minWidth: 560 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
            <Box sx={{ width: 110, typography: 'caption', color: 'text.secondary' }}>Cohort</Box>
            <Box sx={{ width: 70, typography: 'caption', color: 'text.secondary' }}>Size</Box>

            {COHORT_RETENTION.months.map((month) => (
              <Box key={month} sx={{ ...CELL, typography: 'caption', color: 'text.secondary', textAlign: 'center' }}>
                {month}
              </Box>
            ))}
          </Stack>

          <Stack spacing={0.75}>
            {COHORT_RETENTION.cohorts.map((row) => (
              <Stack key={row.cohort} direction="row" spacing={1} alignItems="center">
                <Box sx={{ width: 110, typography: 'subtitle2' }}>{row.cohort}</Box>

                <Box sx={{ width: 70, typography: 'body2', color: 'text.secondary' }}>{fShortenNumber(row.size)}</Box>

                {row.values.map((value, index) => (
                  <Tooltip
                    key={COHORT_RETENTION.months[index]}
                    title={value == null ? 'Not reached yet' : `${Math.round((value / 100) * row.size)} of ${row.size} still booking in ${COHORT_RETENTION.months[index]}`}
                  >
                    <Box
                      sx={{
                        ...CELL,
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        typography: 'caption',
                        fontWeight: 'fontWeightSemiBold',
                        ...cellSx(value),
                      }}
                    >
                      {value == null ? '—' : `${value}%`}
                    </Box>
                  </Tooltip>
                ))}
              </Stack>
            ))}
          </Stack>
        </Box>
      </Scrollbar>
    </Card>
  );
}
