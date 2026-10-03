import { useCallback, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { fDate, fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom } from 'src/components/table';

import { AppModuleLink } from '../app-module-link';
import { REPORT_DIMENSIONS, REPORT_METRICS, SAVED_REPORTS } from '../mocks/mock-analytics';

const TABLE_HEAD = [
  { id: 'name', label: 'Saved view', minWidth: 280 },
  { id: 'breakdown', label: 'Breakdown', minWidth: 240 },
  { id: 'schedule', label: 'Delivery', minWidth: 200 },
  { id: 'recipients', label: 'Recipients', align: 'right', minWidth: 110 },
  { id: 'next', label: 'Next run', minWidth: 140 },
  { id: 'enabled', label: 'On', align: 'center', minWidth: 80 },
];

export function ReportBuilderCard({ sx, ...other }) {
  const [reports, setReports] = useState(SAVED_REPORTS);
  const [dimensions, setDimensions] = useState(['City']);
  const [metrics, setMetrics] = useState(['GMV', 'Net revenue']);

  const toggleIn = (list, setList, value) => setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

  const handleToggleSchedule = useCallback((reportId) => {
    setReports((current) => current.map((report) => (report.id === reportId ? { ...report, enabled: !report.enabled } : report)));
  }, []);

  const handleSave = useCallback(() => {
    if (!dimensions.length || !metrics.length) {
      toast.error('Pick at least one breakdown and one metric');
      return;
    }

    const view = {
      id: `RPT-${Date.now().toString().slice(-4)}`,
      name: `${metrics[0]} by ${dimensions.join(' & ')}`,
      description: `${metrics.join(', ')} broken down by ${dimensions.join(' and ')}`,
      owner: 'Super Admin',
      dimensions,
      metrics,
      schedule: 'Manual only',
      recipients: [],
      lastRunAt: new Date().toISOString(),
      nextRunAt: null,
      enabled: false,
    };

    setReports((current) => [view, ...current]);
    toast.success(`"${view.name}" saved`);
  }, [dimensions, metrics]);

  const scheduled = reports.filter((report) => report.enabled).length;

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Report Builder & Scheduled Reports"
        subheader={`${reports.length} saved views · ${scheduled} delivered on a schedule`}
        action={<AppModuleLink href={paths.superAdminDashboard.backups} label="Backups & Exports" />}
      />

      <Box sx={{ p: 3 }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          Break down by
        </Typography>

        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          {REPORT_DIMENSIONS.map((dimension) => (
            <Chip
              key={dimension}
              label={dimension}
              size="small"
              variant={dimensions.includes(dimension) ? 'filled' : 'outlined'}
              color={dimensions.includes(dimension) ? 'primary' : 'default'}
              onClick={() => toggleIn(dimensions, setDimensions, dimension)}
            />
          ))}
        </Stack>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          Measuring
        </Typography>

        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ mb: 2.5 }}>
          {REPORT_METRICS.map((metric) => (
            <Chip
              key={metric}
              label={metric}
              size="small"
              variant={metrics.includes(metric) ? 'filled' : 'outlined'}
              color={metrics.includes(metric) ? 'success' : 'default'}
              onClick={() => toggleIn(metrics, setMetrics, metric)}
            />
          ))}
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center">
          <Button variant="contained" startIcon={<Iconify icon="solar:diskette-bold" width={18} />} onClick={handleSave}>
            Save View
          </Button>

          <Typography variant="caption" color="text.secondary">
            {dimensions.length || 'no'} breakdown{dimensions.length === 1 ? '' : 's'} · {metrics.length || 'no'} metric
            {metrics.length === 1 ? '' : 's'}
          </Typography>
        </Stack>
      </Box>

      <Scrollbar sx={{ maxHeight: 7 * 62 + 56 }}>
        <Table stickyHeader size="small" sx={{ minWidth: 1080 }}>
          <TableHeadCustom headLabel={TABLE_HEAD} />

          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.id} hover>
                <TableCell>
                  <Typography variant="subtitle2">{report.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {report.description}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                    {report.dimensions.map((dimension) => (
                      <Label key={dimension} variant="soft" color="primary">
                        {dimension}
                      </Label>
                    ))}
                    {report.metrics.slice(0, 2).map((metric) => (
                      <Label key={metric} variant="soft" color="success">
                        {metric}
                      </Label>
                    ))}
                    {report.metrics.length > 2 && (
                      <Label variant="soft" color="default">
                        +{report.metrics.length - 2}
                      </Label>
                    )}
                  </Stack>
                </TableCell>

                <TableCell>
                  <Typography variant="body2">{report.schedule}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    last run {report.lastRunAt ? fToNow(report.lastRunAt) : 'never'}
                  </Typography>
                </TableCell>

                <TableCell align="right">
                  {report.recipients.length ? (
                    <Tooltip title={report.recipients.join(', ')}>
                      <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="flex-end">
                        <Iconify icon="solar:letter-bold" width={16} sx={{ color: 'text.secondary' }} />
                        <Typography variant="body2">{report.recipients.length}</Typography>
                      </Stack>
                    </Tooltip>
                  ) : (
                    <Typography variant="body2" color="text.disabled">
                      —
                    </Typography>
                  )}
                </TableCell>

                <TableCell>
                  {report.nextRunAt ? (
                    <Typography variant="body2">{fDate(report.nextRunAt)}</Typography>
                  ) : (
                    <Typography variant="body2" color="text.disabled">
                      Manual
                    </Typography>
                  )}
                </TableCell>

                <TableCell align="center">
                  <Tooltip title={report.recipients.length ? 'Email delivery' : 'Add recipients to schedule this'}>
                    <span>
                      <Switch size="small" checked={report.enabled} disabled={!report.recipients.length} onChange={() => handleToggleSchedule(report.id)} />
                    </span>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}
