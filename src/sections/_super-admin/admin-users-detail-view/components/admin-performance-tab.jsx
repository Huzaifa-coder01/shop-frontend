import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { useMemo } from 'react';

import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

import { Chart, useChart } from 'src/components/chart';

import { AppPerformanceTable } from 'src/sections/overview/app/app-performance-table';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { DEPARTMENT_MAP, formatResponseTime, trend } from '../../admin-users-view/admin-users-config';

// ----------------------------------------------------------------------

const LEADERBOARD_COLUMNS = [
  { id: 'approvals', label: 'Approvals', align: 'right', format: 'number' },
  { id: 'tickets', label: 'Tickets', align: 'right', format: 'number' },
  { id: 'response', label: 'Avg response', align: 'right', render: (row) => (row.response ? formatResponseTime(row.response) : '—') },
];

// ----------------------------------------------------------------------

export function AdminPerformanceTab({ admin, peers, roleById }) {
  const theme = useTheme();
  const performance = admin.performance || {};

  const categories = useMemo(() => Array.from({ length: 7 }, (_, index) => dayjs().subtract(6 - index, 'day').format('ddd')), []);

  const chartOptions = useChart({
    colors: [theme.palette.primary.main, theme.palette.info.main],
    xaxis: { categories },
    legend: { show: true },
    plotOptions: { bar: { columnWidth: '46%' } },
    stroke: { width: 0 },
  });

  const series = [
    { name: 'Approvals handled', data: performance.weekly?.approvals ?? [] },
    { name: 'Tickets closed', data: performance.weekly?.tickets ?? [] },
  ];

  const leaderboard = useMemo(
    () =>
      peers
        .map((peer) => ({
          id: peer.id,
          name: peer.name,
          caption: roleById[peer.roleId]?.name,
          approvals: peer.performance?.approvalsHandled ?? 0,
          tickets: peer.performance?.ticketsClosed ?? 0,
          response: peer.performance?.avgResponseMins ?? 0,
        }))
        .sort((a, b) => b.approvals + b.tickets - (a.approvals + a.tickets)),
    [peers, roleById]
  );

  const department = DEPARTMENT_MAP[admin.department];

  return (
    <Grid container spacing={3}>
      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Approvals handled', percent: trend(performance.approvalsHandled ?? 0, admin.previousPerformance?.approvalsHandled), total: performance.approvalsHandled ?? 0, icon: 'solar:check-circle-bold', color: 'success' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Tickets closed', percent: trend(performance.ticketsClosed ?? 0, admin.previousPerformance?.ticketsClosed), total: performance.ticketsClosed ?? 0, icon: 'solar:chat-round-dots-bold', color: 'info' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Avg response time', display: performance.avgResponseMins ? formatResponseTime(performance.avgResponseMins) : '—', icon: 'solar:clock-circle-bold', color: 'warning' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'SLA met', percent: trend(performance.slaMet ?? 0, admin.previousPerformance?.slaMet), total: performance.slaMet ?? 0, format: 'percent', icon: 'solar:cup-star-bold', color: 'primary' }} />
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Last 7 days" subheader="Approvals handled and tickets closed per day" />

          <Chart type="bar" series={series} options={chartOptions} height={320} sx={{ py: 2.5, pl: 1, pr: 2.5 }} />
        </Card>
      </Grid>

      <Grid xs={12}>
        <AppPerformanceTable
          title={`${department?.label ?? ''} leaderboard`}
          subtitle="How this admin compares with their department"
          data={leaderboard}
          nameLabel="Administrator"
          columns={LEADERBOARD_COLUMNS}
        />
      </Grid>
    </Grid>
  );
}

AdminPerformanceTab.propTypes = {
  admin: PropTypes.object.isRequired,
  peers: PropTypes.array.isRequired,
  roleById: PropTypes.object.isRequired,
};
