import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { BOOKING_FUNNEL } from './mocks/mock-data';

// ----------------------------------------------------------------------

const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

// ----------------------------------------------------------------------

export function AppBookingFunnel() {
  return (
    <Card sx={{ height: '100%' }}>
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">Booking Funnel</Typography>

        <Typography variant="body2" color="text.secondary">
          Search to successful payment conversion
        </Typography>

        <Stack spacing={2.5} sx={{ mt: 4 }}>
          {BOOKING_FUNNEL.map((item, index) => {
            const previous = index === 0 ? item.count : BOOKING_FUNNEL[index - 1].count;

            const conversion = index === 0 ? 100 : (item.count / previous) * 100;

            return (
              <Box key={item.stage}>
                <Stack direction="row" justifyContent="space-between">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'action.hover',
                      }}
                    >
                      <Iconify icon={item.icon} width={17} />
                    </Box>

                    <Typography variant="subtitle2">{item.stage}</Typography>
                  </Stack>

                  <Typography variant="subtitle2">{formatNumber(item.count)}</Typography>
                </Stack>

                <LinearProgress
                  variant="determinate"
                  value={conversion}
                  sx={{
                    mt: 1,
                    height: 8,
                    borderRadius: 1,
                  }}
                />

                <Typography variant="caption" color="text.secondary">
                  {conversion.toFixed(1)}% conversion
                </Typography>
              </Box>
            );
          })}
        </Stack>
      </Box>
    </Card>
  );
}
