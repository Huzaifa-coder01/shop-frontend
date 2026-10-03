import PropTypes from 'prop-types';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';

import { DRIVER_STATUS_COLOR } from '../../drivers-view/drivers-config';

// ----------------------------------------------------------------------

export function DriversPerformanceTab({ owner }) {
  const drivers = owner?.drivers || [];

  const rated = drivers.filter((driver) => (driver?.performance?.totalTrips || 0) > 0);

  const average = (selector) => (rated.length ? rated.reduce((sum, driver) => sum + (selector(driver) || 0), 0) / rated.length : 0);

  const averageRating = average((driver) => driver.performance?.rating);

  const averageAcceptance = average((driver) => driver.performance?.acceptanceRate);

  const averageCompletion = average((driver) => driver.performance?.completionRate);

  const averageOnTime = average((driver) => driver.performance?.onTimeRate);

  const totalComplaints = drivers.reduce((sum, driver) => sum + (driver.performance?.complaints || 0), 0);

  // --------------------------------------------------------------------
  // RANKING
  // --------------------------------------------------------------------

  const ranked = [...rated].sort((a, b) => (b.performance?.rating || 0) - (a.performance?.rating || 0));

  const needsAttention = rated.filter((driver) => (driver.performance?.acceptanceRate || 0) < 85 || (driver.performance?.completionRate || 0) < 95 || (driver.performance?.rating || 0) < 4.5);

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* HEADLINE METRICS */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <MetricTile label="Average Rating" value={averageRating.toFixed(2)} suffix="/ 5" icon="solar:star-bold" color="warning" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <MetricTile label="Acceptance Rate" value={Math.round(averageAcceptance)} suffix="%" icon="solar:check-circle-bold" color="success" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <MetricTile label="Completion Rate" value={Math.round(averageCompletion)} suffix="%" icon="solar:flag-bold" color="info" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <MetricTile label="Complaints" value={totalComplaints} suffix="total" icon="solar:chat-round-line-bold" color="error" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* ========================================================== */}
        {/* FLEET AVERAGES */}
        {/* ========================================================== */}

        <Grid xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title="Fleet Averages" subheader="Across every driver with completed trips" />

            <Stack spacing={2.5} sx={{ p: 3 }}>
              <MeterRow label="Average rating" value={(averageRating / 5) * 100} display={`${averageRating.toFixed(2)} / 5`} />

              <MeterRow label="Acceptance rate" value={averageAcceptance} display={`${Math.round(averageAcceptance)}%`} />

              <MeterRow label="Completion rate" value={averageCompletion} display={`${Math.round(averageCompletion)}%`} />

              <MeterRow label="On-time rate" value={averageOnTime} display={`${Math.round(averageOnTime)}%`} />
            </Stack>
          </Card>
        </Grid>

        {/* ========================================================== */}
        {/* NEEDS ATTENTION */}
        {/* ========================================================== */}

        <Grid xs={12} md={8}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title="Drivers Needing Attention" subheader="Below 4.5 rating, 85% acceptance or 95% completion" />

            <Stack spacing={2} sx={{ p: 3 }}>
              {needsAttention.length === 0 ? (
                <Box
                  sx={{
                    py: 4,
                    textAlign: 'center',
                    color: 'text.disabled',
                  }}
                >
                  Every driver is meeting the performance thresholds.
                </Box>
              ) : (
                needsAttention.map((driver) => (
                  <Stack key={driver._id} direction="row" spacing={2} alignItems="center">
                    <Avatar src={driver.avatar} alt={driver.name} sx={{ width: 44, height: 44 }}>
                      {driver.name?.charAt(0)}
                    </Avatar>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ typography: 'subtitle2' }}>{driver.name}</Box>

                      <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={0.5} sx={{ mt: 0.5 }}>
                        {(driver.performance?.rating || 0) < 4.5 && (
                          <Label variant="soft" color="error">
                            Rating {(driver.performance?.rating || 0).toFixed(1)}
                          </Label>
                        )}

                        {(driver.performance?.acceptanceRate || 0) < 85 && (
                          <Label variant="soft" color="warning">
                            Acceptance {driver.performance?.acceptanceRate}%
                          </Label>
                        )}

                        {(driver.performance?.completionRate || 0) < 95 && (
                          <Label variant="soft" color="warning">
                            Completion {driver.performance?.completionRate}%
                          </Label>
                        )}

                        {(driver.performance?.complaints || 0) > 0 && (
                          <Label variant="soft" color="default">
                            {driver.performance.complaints} complaint(s)
                          </Label>
                        )}
                      </Stack>
                    </Box>

                    <Label variant="soft" color={DRIVER_STATUS_COLOR[driver.status] || 'default'}>
                      {formatStatus(driver.status)}
                    </Label>
                  </Stack>
                ))
              )}
            </Stack>
          </Card>
        </Grid>
      </Grid>

      {/* ============================================================ */}
      {/* DRIVER TABLE */}
      {/* ============================================================ */}

      <Card>
        <CardHeader title="Driver Performance" subheader="Ratings, acceptance and completion per driver, best rated first" />

        <Scrollbar>
          <Table sx={{ minWidth: 1000 }}>
            <TableHead>
              <TableRow>
                <TableCell>Driver</TableCell>
                <TableCell align="center">Rating</TableCell>
                <TableCell align="center">Acceptance</TableCell>
                <TableCell align="center">Completion</TableCell>
                <TableCell align="center">On Time</TableCell>
                <TableCell align="center">Trips</TableCell>
                <TableCell align="center">Cancelled</TableCell>
                <TableCell align="center">Last 30 Days</TableCell>
                <TableCell align="center">Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {ranked.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 6, color: 'text.disabled' }}>
                    No drivers with completed trips yet.
                  </TableCell>
                </TableRow>
              ) : (
                ranked.map((driver) => {
                  const performance = driver.performance || {};

                  return (
                    <TableRow key={driver._id} hover>
                      <TableCell>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar src={driver.avatar} alt={driver.name} sx={{ width: 36, height: 36 }}>
                            {driver.name?.charAt(0)}
                          </Avatar>

                          <Box>
                            <Box sx={{ typography: 'subtitle2' }}>{driver.name}</Box>

                            <Box
                              sx={{
                                typography: 'caption',
                                color: 'text.disabled',
                              }}
                            >
                              {performance.totalRatings || 0} ratings
                            </Box>
                          </Box>
                        </Stack>
                      </TableCell>

                      <TableCell align="center">
                        <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="center">
                          <Box component="span" sx={{ color: 'warning.main' }}>
                            ★
                          </Box>

                          <Box sx={{ typography: 'subtitle2' }}>{(performance.rating || 0).toFixed(1)}</Box>
                        </Stack>
                      </TableCell>

                      <TableCell align="center">
                        <RateCell value={performance.acceptanceRate} threshold={85} />
                      </TableCell>

                      <TableCell align="center">
                        <RateCell value={performance.completionRate} threshold={95} />
                      </TableCell>

                      <TableCell align="center">
                        <RateCell value={performance.onTimeRate} threshold={85} />
                      </TableCell>

                      <TableCell align="center">{(performance.totalTrips || 0).toLocaleString('en-GB')}</TableCell>

                      <TableCell align="center">{performance.cancelledTrips || 0}</TableCell>

                      <TableCell align="center">{performance.last30DaysTrips || 0}</TableCell>

                      <TableCell align="center">
                        <Label variant="soft" color={DRIVER_STATUS_COLOR[driver.status] || 'default'}>
                          {formatStatus(driver.status)}
                        </Label>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </Card>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function RateCell({ value = 0, threshold }) {
  return (
    <Label variant="soft" color={value >= threshold ? 'success' : value >= threshold - 10 ? 'warning' : 'error'}>
      {value}%
    </Label>
  );
}

RateCell.propTypes = {
  value: PropTypes.number,
  threshold: PropTypes.number.isRequired,
};

// ----------------------------------------------------------------------

function MeterRow({ label, value = 0, display }) {
  const safeValue = Math.min(Math.max(value, 0), 100);

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
        <Box sx={{ typography: 'body2' }}>{label}</Box>

        <Box sx={{ typography: 'subtitle2' }}>{display}</Box>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={safeValue}
        color={safeValue >= 90 ? 'success' : safeValue >= 75 ? 'info' : safeValue >= 60 ? 'warning' : 'error'}
        sx={{
          height: 7,
          borderRadius: 5,
        }}
      />
    </Box>
  );
}

MeterRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number,
  display: PropTypes.node,
};

// ----------------------------------------------------------------------

function MetricTile({ label, value, suffix, icon, color }) {
  return (
    <Card sx={{ p: 2.5, height: '100%' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${color}.lighter`,
            color: `${color}.main`,
            flexShrink: 0,
          }}
        >
          <Iconify icon={icon} width={24} />
        </Box>

        <Box>
          <Box
            sx={{
              typography: 'caption',
              color: 'text.secondary',
            }}
          >
            {label}
          </Box>

          <Stack direction="row" spacing={0.5} alignItems="baseline">
            <Box sx={{ typography: 'h5' }}>{value}</Box>

            <Box
              sx={{
                typography: 'caption',
                color: 'text.disabled',
              }}
            >
              {suffix}
            </Box>
          </Stack>
        </Box>
      </Stack>
    </Card>
  );
}

MetricTile.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
  suffix: PropTypes.string,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversPerformanceTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
