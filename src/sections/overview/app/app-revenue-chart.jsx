import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { useTheme } from '@mui/material/styles';

import { Iconify } from 'src/components/iconify';

import { REVENUE_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

// ----------------------------------------------------------------------

export function AppRevenueChart() {
  const theme = useTheme();

  const [period, setPeriod] = useState('month');

  const data = REVENUE_DATA[period] || [];

  const maxValue = Math.max(...data.map((item) => Number(item.gross) || 0), 1);

  return (
    <Card sx={{ height: '100%' }}>
      <Box sx={{ p: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
          <Box>
            <Typography variant="h6">Revenue Overview</Typography>

            <Typography variant="body2" color="text.secondary">
              Gross revenue, commission and net revenue performance
            </Typography>
          </Box>

          <Tabs
            value={period}
            onChange={(_, value) => setPeriod(value)}
            sx={{
              minHeight: 38,

              '& .MuiTab-root': {
                minHeight: 38,
                minWidth: 'auto',
                px: 1.5,
              },
            }}
          >
            <Tab value="day" label="Day" />
            <Tab value="week" label="Week" />
            <Tab value="month" label="Month" />
            <Tab value="custom" label="Custom" />
          </Tabs>
        </Stack>

        {/* Legend */}
        <Stack direction="row" spacing={3} sx={{ mt: 3 }}>
          <Legend label="Gross Revenue" color={theme.vars.palette.primary.main} />

          <Legend label="Commission" color={theme.vars.palette.info.main} />

          <Legend label="Net Revenue" color={theme.vars.palette.success.main} />
        </Stack>

        {/* Chart */}
        <Box
          sx={{
            mt: 4,
            height: 300,
            display: 'flex',
            alignItems: 'flex-end',
            gap: { xs: 1, sm: 2 },
            overflowX: 'auto',
            pb: 3,
          }}
        >
          {data.map((item) => {
            const gross = Number(item.gross) || 0;
            const commission = Number(item.commission) || 0;
            const net = Number(item.net) || 0;

            const grossHeight = (gross / maxValue) * 220;

            const commissionHeight = (commission / maxValue) * 220;

            const netHeight = (net / maxValue) * 220;

            return (
              <Box
                key={item.label}
                sx={{
                  minWidth: { xs: 42, sm: 55 },
                  flex: 1,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                }}
              >
                <Tooltip
                  title={
                    <Box>
                      <Typography variant="caption" display="block">
                        Gross: {formatCurrency(gross)}
                      </Typography>

                      <Typography variant="caption" display="block">
                        Commission: {formatCurrency(commission)}
                      </Typography>

                      <Typography variant="caption" display="block">
                        Net: {formatCurrency(net)}
                      </Typography>
                    </Box>
                  }
                >
                  <Stack
                    direction="row"
                    spacing={0.5}
                    alignItems="flex-end"
                    sx={{
                      height: 230,
                      cursor: 'pointer',
                    }}
                  >
                    <Box
                      sx={{
                        width: 12,
                        height: Math.max(grossHeight, 6),
                        borderRadius: 0.5,
                        bgcolor: theme.vars.palette.primary.main,
                      }}
                    />

                    <Box
                      sx={{
                        width: 12,
                        height: Math.max(commissionHeight, 6),
                        borderRadius: 0.5,
                        bgcolor: theme.vars.palette.info.main,
                      }}
                    />

                    <Box
                      sx={{
                        width: 12,
                        height: Math.max(netHeight, 6),
                        borderRadius: 0.5,
                        bgcolor: theme.vars.palette.success.main,
                      }}
                    />
                  </Stack>
                </Tooltip>

                <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                  {item.label}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* Summary */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}>
          <RevenueSummary label="Gross Revenue" value={data.reduce((sum, item) => sum + (Number(item.gross) || 0), 0)} />

          <RevenueSummary label="Commission" value={data.reduce((sum, item) => sum + (Number(item.commission) || 0), 0)} />

          <RevenueSummary label="Net Revenue" value={data.reduce((sum, item) => sum + (Number(item.net) || 0), 0)} />
        </Stack>
      </Box>
    </Card>
  );
}

// ----------------------------------------------------------------------

function Legend({ label, color }) {
  return (
    <Stack direction="row" spacing={0.75} alignItems="center">
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          bgcolor: color,
        }}
      />

      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function RevenueSummary({ label, value }) {
  return (
    <Box
      sx={{
        flex: 1,
        p: 1.5,
        borderRadius: 1.5,
        bgcolor: 'background.neutral',
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>

      <Typography variant="subtitle1">{formatCurrency(value)}</Typography>
    </Box>
  );
}
