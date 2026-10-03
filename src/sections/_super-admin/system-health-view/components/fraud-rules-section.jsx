import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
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

import { Chart, useChart } from 'src/components/chart';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { FRAUD_ACTION_COLOR, FRAUD_KIND_COLOR, fCount, getPrecision, TABLE_MAX_HEIGHT } from '../system-health-config';
import { RISK_DISTRIBUTION, RISK_THRESHOLDS, getFraudRules, toggleFraudRule } from '../mocks/mock-security';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'name', label: 'Rule', minWidth: 280 },
  { id: 'kind', label: 'Kind', minWidth: 140 },
  { id: 'condition', label: 'Fires when', minWidth: 300 },
  { id: 'points', label: 'Risk points', align: 'right', minWidth: 120 },
  { id: 'action', label: 'Then', minWidth: 170 },
  { id: 'fired', label: 'Fired 24h', align: 'right', minWidth: 110 },
  { id: 'precision', label: 'Precision', align: 'right', minWidth: 110 },
  { id: 'enabled', label: 'On', align: 'center', minWidth: 90 },
];

// ----------------------------------------------------------------------

export function FraudRulesSection() {
  const theme = useTheme();
  const [revision, setRevision] = useState(0);

  const rules = getFraudRules();

  const summary = useMemo(
    () => ({
      active: rules.filter((rule) => rule.enabled).length,
      fired: rules.reduce((sum, rule) => sum + rule.triggered24h, 0),
      held: RISK_DISTRIBUTION.counts.slice(2).reduce((sum, count) => sum + count, 0),
    }),
    [rules]
  );

  const handleToggle = useCallback((ruleId) => {
    toggleFraudRule(ruleId);
    setRevision((value) => value + 1);
  }, []);

  // Below review, between review and block, then blocked outright
  const riskOptions = useChart({
    colors: [theme.palette.success.main, theme.palette.warning.main, theme.palette.error.main],
    chart: { type: 'bar' },
    plotOptions: { bar: { columnWidth: '48%', borderRadius: 2, distributed: true } },
    legend: { show: false },
    xaxis: { categories: RISK_DISTRIBUTION.categories, title: { text: 'Risk score' } },
    yaxis: { labels: { formatter: (value) => fCount(Math.round(value)) } },
    tooltip: { y: { formatter: (value) => `${fCount(value)} transactions` } },
  });

  // One colour per band rather than per bar, so the thresholds read at a glance
  const bandColors = RISK_DISTRIBUTION.categories.map((label) => {
    const lower = Number(label.split('–')[0]);
    if (lower >= RISK_THRESHOLDS.block) return theme.palette.error.main;
    if (lower >= RISK_THRESHOLDS.review) return theme.palette.warning.main;
    return theme.palette.success.main;
  });

  return (
    <Grid container spacing={3} key={revision}>
      <Grid xs={12} md={5}>
        <Card sx={{ height: '100%' }}>
          <CardHeader
            title="Risk score distribution"
            subheader={`Scores over ${RISK_THRESHOLDS.review} go to review, over ${RISK_THRESHOLDS.block} are blocked outright — ${fCount(summary.held)} transactions in the last 24h.`}
          />

          <Chart
            type="bar"
            series={[{ name: 'Transactions', data: RISK_DISTRIBUTION.counts }]}
            options={{ ...riskOptions, colors: bandColors }}
            height={300}
            sx={{ py: 2.5, pl: 1, pr: 2.5 }}
          />
        </Card>
      </Grid>

      <Grid xs={12} md={7}>
        <Card sx={{ height: '100%' }}>
          <CardHeader
            title="Fraud rules"
            subheader={`${summary.active} of ${rules.length} active · ${fCount(summary.fired)} fired in the last 24h. Precision is how often a rule was right over the past week.`}
          />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1280 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {rules.map((rule) => {
                  const precision = getPrecision(rule);

                  return (
                    <TableRow key={rule.id} hover sx={{ opacity: rule.enabled ? 1 : 0.6 }}>
                      <TableCell>
                        <Typography variant="subtitle2">{rule.name}</Typography>
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color={FRAUD_KIND_COLOR[rule.kind]}>
                          {rule.kind}
                        </Label>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {rule.condition}
                        </Typography>
                        <Typography variant="caption" color="text.disabled">
                          window: {rule.window}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">
                        <Typography variant="subtitle2">+{rule.riskPoints}</Typography>
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color={FRAUD_ACTION_COLOR[rule.action]}>
                          {rule.action}
                        </Label>
                      </TableCell>

                      <TableCell align="right">{fCount(rule.triggered24h)}</TableCell>

                      <TableCell align="right">
                        {precision == null ? (
                          <Typography variant="body2" color="text.disabled">
                            —
                          </Typography>
                        ) : (
                          <Tooltip title={`${rule.falsePositives7d} false positives in 7 days`}>
                            <Typography variant="body2" color={precision >= 90 ? 'success.main' : precision >= 75 ? 'warning.main' : 'error.main'}>
                              {precision}%
                            </Typography>
                          </Tooltip>
                        )}
                      </TableCell>

                      <TableCell align="center">
                        <Switch size="small" checked={rule.enabled} onChange={() => handleToggle(rule.id)} />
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
