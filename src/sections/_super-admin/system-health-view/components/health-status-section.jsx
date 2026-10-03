import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';

import { fToNow } from 'src/utils/format-time';

import { Chart, useChart } from 'src/components/chart';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import {
  SERVICE_GROUPS,
  SERVICE_STATUS_MAP,
  SLO,
  fCount,
  fMs,
  fPct,
  fUptime,
  getGroupStatus,
  getOverallStatus,
  meetsLatencySlo,
  meetsUptimeSlo,
  TABLE_MAX_HEIGHT,
} from '../system-health-config';
import { LATENCY_SERIES, SERVICES, getAlerts } from '../mocks/mock-system-health';

const TABLE_HEAD = [
  { id: 'name', label: 'Service', minWidth: 220 },
  { id: 'group', label: 'Layer', minWidth: 110 },
  { id: 'status', label: 'Status', minWidth: 130 },
  { id: 'p95', label: 'p95', align: 'right', minWidth: 90 },
  { id: 'p99', label: 'p99', align: 'right', minWidth: 90 },
  { id: 'errorRate', label: 'Error rate', align: 'right', minWidth: 110 },
  { id: 'traffic', label: 'Req / min', align: 'right', minWidth: 110 },
  { id: 'uptime', label: 'Uptime 30d', align: 'right', minWidth: 120 },
  { id: 'checked', label: 'Last check', align: 'right', minWidth: 120 },
];

// One card per layer — the four the brief names, plus push
function LayerCard({ group, services }) {
  const status = getGroupStatus(services, group.value);
  const meta = SERVICE_STATUS_MAP[status];
  const members = services.filter((service) => service.group === group.value);
  const healthy = members.filter((service) => service.status === 'Operational').length;

  return (
    <Card sx={{ p: 2.5, height: '100%' }}>
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Box
          sx={{
            width: 40,
            height: 40,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 1.5,
            bgcolor: `${meta.color}.lighter`,
            color: `${meta.color}.main`,
          }}
        >
          <Iconify icon={group.icon} width={22} />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" noWrap>
            {group.label}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {healthy} of {members.length} healthy
          </Typography>
        </Box>
      </Stack>

      <Label variant="soft" color={meta.color} startIcon={<Iconify icon={meta.icon} />} sx={{ mt: 2 }}>
        {status}
      </Label>
    </Card>
  );
}

export function HealthStatusSection() {
  const theme = useTheme();

  const alerts = getAlerts();
  const overall = getOverallStatus(SERVICES);
  const overallMeta = SERVICE_STATUS_MAP[overall];

  const summary = useMemo(() => {
    const worstP95 = Math.max(...SERVICES.map((service) => service.p95Ms));
    const avgUptime = SERVICES.reduce((sum, service) => sum + service.uptime30d, 0) / SERVICES.length;
    const breaching = SERVICES.filter((service) => !meetsUptimeSlo(service) || !meetsLatencySlo(service)).length;
    const firing = alerts.filter((alert) => alert.status === 'Firing').length;

    return { worstP95, avgUptime, breaching, firing };
  }, [alerts]);

  const latencyOptions = useChart({
    colors: [theme.palette.info.main, theme.palette.warning.main, theme.palette.error.main],
    stroke: { width: 2, curve: 'smooth' },
    xaxis: {
      type: 'datetime',
      categories: LATENCY_SERIES.categories,
      labels: { datetimeUTC: false, format: 'HH:mm' },
    },
    yaxis: { labels: { formatter: (value) => fMs(value) } },
    tooltip: { x: { format: 'dd MMM HH:mm' }, y: { formatter: (value) => fMs(value) } },
    annotations: {
      yaxis: [
        {
          y: SLO.p95Ms,
          borderColor: theme.palette.error.main,
          strokeDashArray: 4,
          label: {
            text: `p95 budget ${SLO.p95Ms}ms`,
            style: { background: theme.palette.error.main, color: theme.palette.common.white },
          },
        },
      ],
    },
  });

  return (
    <Grid container spacing={3}>
      {SERVICE_GROUPS.map((group) => (
        <Grid key={group.value} xs={12} sm={6} md={2.4}>
          <LayerCard group={group} services={SERVICES} />
        </Grid>
      ))}

      <Grid xs={12}>
        <Card>
          <CardHeader
            title="Response time — last 24 hours"
            subheader={`p50, p95 and p99 across the platform. ${summary.breaching} service${summary.breaching === 1 ? '' : 's'} outside SLO.`}
          />

          <Chart type="line" series={LATENCY_SERIES.series} options={latencyOptions} height={320} sx={{ py: 2.5, pl: 1, pr: 2.5 }} />
        </Card>
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Services" subheader="Every API, database, queue, storage and push dependency" />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1080 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {SERVICES.map((service) => {
                  const meta = SERVICE_STATUS_MAP[service.status];
                  const latencyBreach = !meetsLatencySlo(service);
                  const uptimeBreach = !meetsUptimeSlo(service);

                  return (
                    <TableRow key={service.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2">{service.name}</Typography>

                        <Typography variant="caption" color="text.secondary">
                          {service.note ?? service.region}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {SERVICE_GROUPS.find((group) => group.value === service.group)?.label}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color={meta.color}>
                          {service.status}
                        </Label>
                      </TableCell>

                      <TableCell align="right">
                        <Typography variant="body2" color={latencyBreach ? 'warning.main' : 'text.primary'}>
                          {fMs(service.p95Ms)}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">{fMs(service.p99Ms)}</TableCell>

                      <TableCell align="right">
                        <Typography variant="body2" color={service.errorRatePct > SLO.errorRatePct ? 'error.main' : 'text.primary'}>
                          {fPct(service.errorRatePct)}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">{fCount(service.requestsPerMin)}</TableCell>

                      <TableCell align="right">
                        <Tooltip title={uptimeBreach ? `Below the ${SLO.uptime}% objective` : 'Meeting the objective'}>
                          <Typography variant="body2" color={uptimeBreach ? 'warning.main' : 'success.main'}>
                            {fUptime(service.uptime30d)}
                          </Typography>
                        </Tooltip>
                      </TableCell>

                      <TableCell align="right">
                        <Typography variant="caption" color="text.secondary">
                          {fToNow(service.lastCheckedAt)}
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
