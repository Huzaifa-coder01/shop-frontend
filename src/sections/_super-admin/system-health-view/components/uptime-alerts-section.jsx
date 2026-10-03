import { useCallback, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';

import { fDateTime, fToNow } from 'src/utils/format-time';

import { Chart, useChart } from 'src/components/chart';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { ALERT_CHANNELS, ALERT_METRIC_MAP, ALERT_STATUS_COLOR, SEVERITY_COLOR, SLO, downtimeMinutes, fUptime, TABLE_MAX_HEIGHT } from '../system-health-config';
import { UPTIME_SERIES, acknowledgeAlert, getAlertRules, getAlerts, resolveAlert, toggleAlertRule } from '../mocks/mock-system-health';

const ALERT_HEAD = [
  { id: 'rule', label: 'Alert', minWidth: 240 },
  { id: 'service', label: 'Service', minWidth: 180 },
  { id: 'value', label: 'Measured', align: 'right', minWidth: 140 },
  { id: 'status', label: 'Status', minWidth: 130 },
  { id: 'started', label: 'Started', minWidth: 130 },
  { id: 'owner', label: 'Acknowledged by', minWidth: 160 },
  { id: 'actions', label: '', align: 'right', minWidth: 180 },
];

const RULE_HEAD = [
  { id: 'name', label: 'Rule', minWidth: 240 },
  { id: 'condition', label: 'Condition', minWidth: 220 },
  { id: 'scope', label: 'Scope', minWidth: 180 },
  { id: 'channels', label: 'Notifies', minWidth: 180 },
  { id: 'triggered', label: 'Fired (30d)', align: 'right', minWidth: 110 },
  { id: 'last', label: 'Last fired', minWidth: 130 },
  { id: 'enabled', label: 'Enabled', align: 'right', minWidth: 100 },
];

export function UptimeAlertsSection() {
  const theme = useTheme();

  // Bumped after every mutation so the store's new array is read back
  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  const alerts = getAlerts();
  const rules = getAlertRules();

  const firing = alerts.filter((alert) => alert.status === 'Firing');
  const acknowledged = alerts.filter((alert) => alert.status === 'Acknowledged');

  const uptimeValues = UPTIME_SERIES.series[0].data;
  const monthUptime = uptimeValues.reduce((sum, value) => sum + value, 0) / uptimeValues.length;
  const worstDay = Math.min(...uptimeValues);

  const handleAcknowledge = useCallback(
    (alertId) => {
      acknowledgeAlert(alertId);
      refresh();
    },
    [refresh]
  );

  const handleResolve = useCallback(
    (alertId) => {
      resolveAlert(alertId);
      refresh();
    },
    [refresh]
  );

  const handleToggleRule = useCallback(
    (ruleId) => {
      toggleAlertRule(ruleId);
      refresh();
    },
    [refresh]
  );

  const uptimeOptions = useChart({
    colors: [theme.palette.success.main],
    chart: { type: 'bar' },
    plotOptions: { bar: { columnWidth: '52%', borderRadius: 2 } },
    xaxis: { type: 'datetime', categories: UPTIME_SERIES.categories, labels: { datetimeUTC: false, format: 'dd MMM' } },
    yaxis: { min: 99, max: 100, tickAmount: 4, labels: { formatter: (value) => `${value.toFixed(2)}%` } },
    tooltip: { x: { format: 'dd MMM yyyy' }, y: { formatter: (value) => fUptime(value) } },
    annotations: {
      yaxis: [
        {
          y: SLO.uptime,
          borderColor: theme.palette.warning.main,
          strokeDashArray: 4,
          label: { text: `SLO ${SLO.uptime}%`, style: { background: theme.palette.warning.main, color: theme.palette.common.white } },
        },
      ],
    },
  });

  return (
    <Grid container spacing={3} key={revision}>
      <Grid xs={12}>
        <Card>
          <CardHeader
            title="Uptime — last 30 days"
            subheader={`Objective ${SLO.uptime}%. Worst day ${fUptime(worstDay)}, which spends ${downtimeMinutes(worstDay)} minutes of budget.`}
          />

          <Chart type="bar" series={UPTIME_SERIES.series} options={uptimeOptions} height={300} sx={{ py: 2.5, pl: 1, pr: 2.5 }} />
        </Card>
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Alerts" subheader="Acknowledge to claim an alert, resolve once the cause is fixed" />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1180 }}>
              <TableHeadCustom headLabel={ALERT_HEAD} />

              <TableBody>
                {alerts.map((alert) => (
                  <TableRow key={alert.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Label variant="soft" color={SEVERITY_COLOR[alert.severity]}>
                          {alert.severity}
                        </Label>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="subtitle2" noWrap>
                            {alert.rule}
                          </Typography>

                          <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                            {alert.note}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>

                    <TableCell>{alert.service}</TableCell>

                    <TableCell align="right">
                      <Typography variant="subtitle2" color="error.main">
                        {alert.value}
                        {alert.unit === '%' ? '%' : ` ${alert.unit}`}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        threshold {alert.threshold}
                        {alert.unit === '%' ? '%' : ` ${alert.unit}`}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Label variant="soft" color={ALERT_STATUS_COLOR[alert.status]}>
                        {alert.status}
                      </Label>
                    </TableCell>

                    <TableCell>
                      <Tooltip title={fDateTime(alert.startedAt)}>
                        <Typography variant="body2">{fToNow(alert.startedAt)}</Typography>
                      </Tooltip>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" color={alert.acknowledgedBy ? 'text.primary' : 'text.disabled'}>
                        {alert.acknowledgedBy ?? '—'}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        {alert.status === 'Firing' && (
                          <Button size="small" variant="outlined" onClick={() => handleAcknowledge(alert.id)}>
                            Acknowledge
                          </Button>
                        )}

                        {alert.status !== 'Resolved' && (
                          <Button size="small" color="success" variant="soft" onClick={() => handleResolve(alert.id)}>
                            Resolve
                          </Button>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}

                <TableNoData notFound={!alerts.length} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Alert rules" subheader="What gets watched, and who hears about it" />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1080 }}>
              <TableHeadCustom headLabel={RULE_HEAD} />

              <TableBody>
                {rules.map((rule) => {
                  const metric = ALERT_METRIC_MAP[rule.metric];

                  return (
                    <TableRow key={rule.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2">{rule.name}</Typography>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {metric?.label} {metric?.comparison === 'below' ? 'below' : 'above'} {rule.threshold}
                          {metric?.unit === '%' ? '%' : ` ${metric?.unit}`}
                        </Typography>
                      </TableCell>

                      <TableCell>{rule.scopeLabel}</TableCell>

                      <TableCell>
                        <Stack direction="row" spacing={0.5}>
                          {rule.channels.map((channel) => {
                            const meta = ALERT_CHANNELS.find((item) => item.value === channel);

                            return (
                              <Tooltip key={channel} title={meta?.label ?? channel}>
                                <Box sx={{ color: 'text.secondary', display: 'inline-flex' }}>
                                  <Iconify icon={meta?.icon ?? 'solar:bell-bold'} width={18} />
                                </Box>
                              </Tooltip>
                            );
                          })}
                        </Stack>
                      </TableCell>

                      <TableCell align="right">{rule.triggered30d}</TableCell>

                      <TableCell>
                        <Typography variant="caption" color="text.secondary">
                          {fToNow(rule.lastTriggeredAt)}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">
                        <Switch size="small" checked={rule.enabled} onChange={() => handleToggleRule(rule.id)} />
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
