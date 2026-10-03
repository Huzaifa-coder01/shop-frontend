import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';

import { Chart, useChart } from 'src/components/chart';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { STORAGE_WARNING_PCT, fCount, fGb, fPct, getUsageColor, getUsagePct, TABLE_MAX_HEIGHT } from '../system-health-config';
import { BANDWIDTH_SERIES, BANDWIDTH_SUMMARY, STORAGE_BUCKETS } from '../mocks/mock-system-health';

const TABLE_HEAD = [
  { id: 'name', label: 'Bucket', minWidth: 220 },
  { id: 'region', label: 'Region', minWidth: 130 },
  { id: 'used', label: 'Used', align: 'right', minWidth: 200 },
  { id: 'quota', label: 'Quota', align: 'right', minWidth: 110 },
  { id: 'objects', label: 'Objects', align: 'right', minWidth: 130 },
  { id: 'growth', label: 'Growth / day', align: 'right', minWidth: 130 },
  { id: 'full', label: 'Full in', align: 'right', minWidth: 120 },
];

// Days until the bucket meets its quota at the current growth rate
const daysToFull = (bucket) => (bucket.growthGbPerDay > 0 ? Math.round((bucket.quotaGb - bucket.usedGb) / bucket.growthGbPerDay) : null);

export function StorageSection() {
  const theme = useTheme();

  const totals = useMemo(
    () => ({
      used: STORAGE_BUCKETS.reduce((sum, bucket) => sum + bucket.usedGb, 0),
      quota: STORAGE_BUCKETS.reduce((sum, bucket) => sum + bucket.quotaGb, 0),
      objects: STORAGE_BUCKETS.reduce((sum, bucket) => sum + bucket.objects, 0),
      growth: STORAGE_BUCKETS.reduce((sum, bucket) => sum + bucket.growthGbPerDay, 0),
      warning: STORAGE_BUCKETS.filter((bucket) => getUsagePct(bucket) >= STORAGE_WARNING_PCT).length,
    }),
    []
  );

  const usedPct = Math.round((totals.used / totals.quota) * 100);
  const egressPct = Math.round((BANDWIDTH_SUMMARY.egressTbMonth / BANDWIDTH_SUMMARY.egressQuotaTb) * 100);

  const bandwidthOptions = useChart({
    colors: [theme.palette.info.main],
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    stroke: { width: 2, curve: 'smooth' },
    xaxis: { type: 'datetime', categories: BANDWIDTH_SERIES.categories, labels: { datetimeUTC: false, format: 'dd MMM' } },
    yaxis: { labels: { formatter: (value) => `${fCount(Math.round(value))} GB` } },
    tooltip: { x: { format: 'dd MMM yyyy' }, y: { formatter: (value) => `${fCount(value)} GB` } },
  });

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={8}>
        <Card sx={{ height: '100%' }}>
          <CardHeader
            title="Bandwidth — last 30 days"
            subheader={`${BANDWIDTH_SUMMARY.cdnOffloadPct}% served from the CDN edge. $${fCount(BANDWIDTH_SUMMARY.costMonth)} in egress cost this month.`}
          />

          <Chart type="area" series={BANDWIDTH_SERIES.series} options={bandwidthOptions} height={300} sx={{ py: 2.5, pl: 1, pr: 2.5 }} />
        </Card>
      </Grid>

      <Grid xs={12} md={4}>
        <Card sx={{ p: 3, height: '100%' }}>
          <Typography variant="subtitle1">Capacity</Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Across every bucket
          </Typography>

          <Box sx={{ mt: 3 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="body2">Storage</Typography>
              <Typography variant="subtitle2">
                {fGb(totals.used)} / {fGb(totals.quota)}
              </Typography>
            </Stack>

            <LinearProgress variant="determinate" value={usedPct} color={getUsageColor(usedPct)} sx={{ height: 8, borderRadius: 1 }} />
          </Box>

          <Box sx={{ mt: 3 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="body2">Monthly egress</Typography>
              <Typography variant="subtitle2">
                {BANDWIDTH_SUMMARY.egressTbMonth} / {BANDWIDTH_SUMMARY.egressQuotaTb} TB
              </Typography>
            </Stack>

            <LinearProgress variant="determinate" value={egressPct} color={getUsageColor(egressPct)} sx={{ height: 8, borderRadius: 1 }} />
          </Box>

          <Stack spacing={1.5} sx={{ mt: 4 }}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Objects stored
              </Typography>
              <Typography variant="subtitle2">{fCount(totals.objects)}</Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Growing by
              </Typography>
              <Typography variant="subtitle2">{fGb(totals.growth)} / day</Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                CDN offload
              </Typography>
              <Typography variant="subtitle2">{fPct(BANDWIDTH_SUMMARY.cdnOffloadPct)}</Typography>
            </Stack>
          </Stack>
        </Card>
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Buckets" subheader={`A bucket is flagged once it passes ${STORAGE_WARNING_PCT}% of its quota`} />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1080 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {STORAGE_BUCKETS.map((bucket) => {
                  const pct = getUsagePct(bucket);
                  const remaining = daysToFull(bucket);

                  return (
                    <TableRow key={bucket.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2" sx={{ fontFamily: 'monospace' }}>
                          {bucket.name}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          {bucket.purpose}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color="default">
                          {bucket.region}
                        </Label>
                      </TableCell>

                      <TableCell align="right" sx={{ minWidth: 200 }}>
                        <Typography variant="body2">
                          {fGb(bucket.usedGb)} ({pct}%)
                        </Typography>

                        <LinearProgress variant="determinate" value={pct} color={getUsageColor(pct)} sx={{ height: 6, borderRadius: 1, mt: 0.5 }} />
                      </TableCell>

                      <TableCell align="right">{fGb(bucket.quotaGb)}</TableCell>

                      <TableCell align="right">{fCount(bucket.objects)}</TableCell>

                      <TableCell align="right">{fGb(bucket.growthGbPerDay)}</TableCell>

                      <TableCell align="right">
                        <Typography variant="body2" color={remaining != null && remaining < 60 ? 'warning.main' : 'text.secondary'}>
                          {remaining != null ? `${fCount(remaining)} days` : '—'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}
