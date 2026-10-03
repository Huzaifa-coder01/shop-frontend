import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';

import { Chart, useChart } from 'src/components/chart';
import { Label } from 'src/components/label';

import { SERVICE_STATUS_MAP, fCount, fMs, fPct } from '../system-health-config';
import { PUSH_PROVIDERS, PUSH_SERIES } from '../mocks/mock-system-health';

export function PushHealthSection() {
  const theme = useTheme();

  const totals = useMemo(
    () => ({
      sent: PUSH_PROVIDERS.reduce((sum, provider) => sum + provider.sent24h, 0),
      failed: PUSH_PROVIDERS.reduce((sum, provider) => sum + provider.failed24h, 0),
      invalid: PUSH_PROVIDERS.reduce((sum, provider) => sum + provider.invalidTokens, 0),
    }),
    []
  );

  const options = useChart({
    colors: [theme.palette.success.main, theme.palette.error.main],
    chart: { stacked: true },
    plotOptions: { bar: { columnWidth: '56%', borderRadius: 2 } },
    xaxis: { type: 'datetime', categories: PUSH_SERIES.categories, labels: { datetimeUTC: false, format: 'dd MMM' } },
    yaxis: { labels: { formatter: (value) => fCount(Math.round(value)) } },
    tooltip: { x: { format: 'dd MMM yyyy' }, y: { formatter: (value) => fCount(value) } },
  });

  return (
    <Grid container spacing={3}>
      {PUSH_PROVIDERS.map((provider) => {
        const meta = SERVICE_STATUS_MAP[provider.status];
        const rate = provider.sent24h ? (provider.delivered24h / provider.sent24h) * 100 : 0;

        return (
          <Grid key={provider.id} xs={12} md={4}>
            <Card sx={{ p: 2.5, height: '100%' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle2" noWrap>
                    {provider.name}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {provider.platform} · p95 {fMs(provider.p95Ms)}
                  </Typography>
                </Box>

                <Label variant="soft" color={meta.color}>
                  {provider.status}
                </Label>
              </Stack>

              <Box sx={{ mt: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ typography: 'caption', color: 'text.secondary', mb: 0.5 }}>
                  <span>Delivered</span>
                  <span>{rate.toFixed(1)}%</span>
                </Stack>

                <LinearProgress variant="determinate" value={rate} color={rate >= 97 ? 'success' : 'warning'} sx={{ height: 6, borderRadius: 1 }} />
              </Box>

              <Stack direction="row" spacing={3} sx={{ mt: 2 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Sent 24h
                  </Typography>
                  <Typography variant="subtitle2">{fCount(provider.sent24h)}</Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Failed
                  </Typography>
                  <Typography variant="subtitle2" color={provider.failed24h ? 'error.main' : 'text.primary'}>
                    {fCount(provider.failed24h)}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Open rate
                  </Typography>
                  <Typography variant="subtitle2">{fPct(provider.openRatePct)}</Typography>
                </Box>
              </Stack>

              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                {fCount(provider.tokensRegistered)} tokens registered · {fCount(provider.invalidTokens)} invalid
              </Typography>
            </Card>
          </Grid>
        );
      })}

      <Grid xs={12}>
        <Card>
          <CardHeader title="Push delivery — last 14 days" subheader={`${fCount(totals.sent)} sent in the last 24h · ${fCount(totals.invalid)} stale tokens due for cleanup`} />

          <Chart type="bar" series={PUSH_SERIES.series} options={options} height={300} sx={{ py: 2.5, pl: 1, pr: 2.5 }} />
        </Card>
      </Grid>
    </Grid>
  );
}
