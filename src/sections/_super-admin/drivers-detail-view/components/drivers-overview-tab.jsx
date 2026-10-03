import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';

import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { fDisplayDateTime } from 'src/utils/format-time';

import { ASSIGNMENT_MODE_META, CAR_OWNER_STATUS_COLOR, COMPLIANCE_STATUS_COLOR, VEHICLE_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { getFleetSummary, VEHICLE_STATUS } from '../../drivers-view/mocks/mock-data';

// ----------------------------------------------------------------------

export function DriversOverviewTab({ owner }) {
  const vehicles = owner?.vehicles || [];

  const summary = getFleetSummary(owner);

  const assignmentMeta = ASSIGNMENT_MODE_META[owner?.assignment?.mode];

  const complianceStatus = summary.expiredDocuments > 0 ? 'expired' : summary.expiringDocuments > 0 ? 'expiring_soon' : 'valid';

  // --------------------------------------------------------------------
  // FLEET BREAKDOWN BY CATEGORY
  // --------------------------------------------------------------------

  const categoryBreakdown = vehicles.reduce((accumulator, vehicle) => {
    const key = vehicle?.category || 'unknown';

    accumulator[key] = (accumulator[key] || 0) + 1;

    return accumulator;
  }, {});

  return (
    <Grid container spacing={3}>
      {/* LEFT */}

      <Grid xs={12} md={5}>
        <Stack spacing={3}>
          <Card>
            <CardHeader title="Owner / Driver Information" subheader="Account and contact details" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row icon="solar:user-bold" label="Full Name" value={owner?.name || 'N/A'} />

              <Row icon="solar:buildings-bold" label="Trading As" value={owner?.companyName || 'Individual owner'} />

              <Row icon="solar:letter-bold" label="Email" value={owner?.email || 'N/A'} />

              <Row icon="solar:phone-bold" label="Phone" value={owner?.phone || 'N/A'} />

              <Row icon="solar:map-point-bold" label="Location" value={owner?.city ? `${owner.city}, ${owner.country || ''}` : 'N/A'} />

              <Row icon="solar:calendar-bold" label="Joined" value={owner?.joinedAt ? fDisplayDateTime(owner.joinedAt) : 'N/A'} />

              <Row
                icon="solar:shield-check-bold"
                label="Account Status"
                value={
                  <Label variant="soft" color={CAR_OWNER_STATUS_COLOR[owner?.status] || 'default'}>
                    {formatStatus(owner?.status)}
                  </Label>
                }
              />

              <Row
                icon="solar:routing-2-bold"
                label="Assignment Rule"
                value={
                  <Label variant="soft" color={assignmentMeta?.color || 'default'}>
                    {assignmentMeta?.label || 'Not set'}
                  </Label>
                }
              />
            </Stack>
          </Card>

          {/* FLEET HEALTH */}

          <Card>
            <CardHeader title="Fleet Health" subheader="Share of the fleet available to riders right now" />

            <Stack spacing={2.5} sx={{ p: 3 }}>
              <ProgressRow label="On the market" value={summary.activeVehicles} total={summary.totalVehicles} color="success" />

              <ProgressRow label="Off market / in maintenance" value={summary.offMarketVehicles} total={summary.totalVehicles} color="warning" />

              <ProgressRow label="Awaiting approval" value={summary.pendingVehicles} total={summary.totalVehicles} color="info" />

              <ProgressRow label="Drivers online" value={summary.onlineDrivers + summary.onTripDrivers} total={summary.totalDrivers} color="success" />
            </Stack>
          </Card>
        </Stack>
      </Grid>

      {/* RIGHT */}

      <Grid xs={12} md={7}>
        <Stack spacing={3}>
          <Grid container spacing={3}>
            <Grid xs={12} sm={6}>
              <MetricCard title="Fleet Size" value={summary.totalVehicles} subtitle={`${summary.activeVehicles} bookable`} icon="solar:bus-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard title="Drivers" value={summary.totalDrivers} subtitle={`${summary.activeDrivers} approved`} icon="solar:users-group-rounded-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard
                title="Approval Queue"
                value={summary.pendingVehicles + summary.pendingDrivers}
                subtitle="Vehicles and drivers pending"
                icon="solar:clipboard-check-bold"
              />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard title="Open Incidents" value={summary.openIncidents} subtitle="Accidents, damage and SOS" icon="solar:danger-triangle-bold" />
            </Grid>
          </Grid>

          {/* PERFORMANCE */}

          <Card>
            <CardHeader title="Fleet Performance" subheader="Rolling performance across every driver on the account" />

            <Grid container spacing={3} sx={{ p: 3 }}>
              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:star-bold" label="Average Rating" value={`${(owner?.performance?.averageRating || 0).toFixed(1)} / 5`} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:check-circle-bold" label="Acceptance Rate" value={`${owner?.performance?.acceptanceRate || 0}%`} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:flag-bold" label="Completion Rate" value={`${owner?.performance?.completionRate || 0}%`} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:clock-circle-bold" label="On-Time Rate" value={`${owner?.performance?.onTimeRate || 0}%`} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:map-arrow-square-bold" label="Total Trips" value={(owner?.performance?.totalTrips || 0).toLocaleString('en-GB')} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:wallet-money-bold" label="Earnings (30 days)" value={`£${(owner?.earnings?.last30Days || 0).toLocaleString('en-GB')}`} />
              </Grid>
            </Grid>
          </Card>

          {/* FLEET COMPOSITION */}

          <Card>
            <CardHeader title="Fleet Composition" subheader="Vehicles by status and category" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <StatusRow label="Active" value={vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.ACTIVE).length} status={VEHICLE_STATUS.ACTIVE} />

              <StatusRow label="Pending Approval" value={vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.PENDING).length} status={VEHICLE_STATUS.PENDING} />

              <StatusRow
                label="Changes Requested"
                value={vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.CHANGES_REQUESTED).length}
                status={VEHICLE_STATUS.CHANGES_REQUESTED}
              />

              <StatusRow label="Suspended" value={vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.SUSPENDED).length} status={VEHICLE_STATUS.SUSPENDED} />

              <StatusRow label="Off Market" value={vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.OFF_MARKET).length} status={VEHICLE_STATUS.OFF_MARKET} />

              <StatusRow label="Rejected" value={vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.REJECTED).length} status={VEHICLE_STATUS.REJECTED} />

              <Box
                sx={{
                  pt: 1,
                  borderTop: (theme) => `dashed 1px ${theme.vars.palette.divider}`,
                }}
              >
                <Box
                  sx={{
                    typography: 'caption',
                    color: 'text.secondary',
                    mb: 1,
                  }}
                >
                  By category
                </Box>

                <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
                  {Object.entries(categoryBreakdown).map(([category, count]) => (
                    <Label key={category} variant="soft" color="default">
                      {formatStatus(category)} · {count}
                    </Label>
                  ))}

                  {Object.keys(categoryBreakdown).length === 0 && (
                    <Box
                      sx={{
                        typography: 'body2',
                        color: 'text.disabled',
                      }}
                    >
                      No vehicles registered.
                    </Box>
                  )}
                </Stack>
              </Box>
            </Stack>
          </Card>

          {/* COMPLIANCE SNAPSHOT */}

          <Card>
            <CardHeader title="Compliance Snapshot" subheader="Registration, insurance, MOT and licence expiry" />

            <Grid container spacing={3} sx={{ p: 3 }}>
              <Grid xs={12} sm={4}>
                <PerformanceItem
                  icon="solar:shield-check-bold"
                  label="Documents Valid"
                  value={
                    <Label variant="soft" color={COMPLIANCE_STATUS_COLOR[complianceStatus]}>
                      {formatStatus(complianceStatus)}
                    </Label>
                  }
                />
              </Grid>

              <Grid xs={12} sm={4}>
                <PerformanceItem icon="solar:calendar-mark-bold" label="Expiring Soon" value={summary.expiringDocuments} />
              </Grid>

              <Grid xs={12} sm={4}>
                <PerformanceItem icon="solar:danger-triangle-bold" label="Expired" value={summary.expiredDocuments} />
              </Grid>
            </Grid>
          </Card>
        </Stack>
      </Grid>
    </Grid>
  );
}

// ----------------------------------------------------------------------

function Row({ icon, label, value }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{
          color: 'text.secondary',
          typography: 'body2',
        }}
      >
        <Iconify icon={icon} width={18} />

        <span>{label}</span>
      </Stack>

      <Box
        sx={{
          typography: 'subtitle2',
          textAlign: 'right',
        }}
      >
        {value}
      </Box>
    </Stack>
  );
}

Row.propTypes = {
  icon: PropTypes.string,
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function MetricCard({ title, value, subtitle, icon }) {
  return (
    <Card sx={{ height: '100%' }}>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ p: 3 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'primary.lighter',
            color: 'primary.main',
            flexShrink: 0,
          }}
        >
          <Iconify icon={icon} width={26} />
        </Box>

        <Box>
          <Box
            sx={{
              typography: 'caption',
              color: 'text.secondary',
            }}
          >
            {title}
          </Box>

          <Box
            sx={{
              typography: 'h5',
              mt: 0.25,
            }}
          >
            {value}
          </Box>

          <Box
            sx={{
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            {subtitle}
          </Box>
        </Box>
      </Stack>
    </Card>
  );
}

MetricCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.node,
  subtitle: PropTypes.string,
  icon: PropTypes.string.isRequired,
};

// ----------------------------------------------------------------------

function PerformanceItem({ icon, label, value }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'primary.lighter',
          color: 'primary.main',
          flexShrink: 0,
        }}
      >
        <Iconify icon={icon} width={22} />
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

        <Box sx={{ typography: 'subtitle1' }}>{value}</Box>
      </Box>
    </Stack>
  );
}

PerformanceItem.propTypes = {
  icon: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function ProgressRow({ label, value, total, color = 'primary' }) {
  const percentage = total ? Math.round((value / total) * 100) : 0;

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
        <Box sx={{ typography: 'body2' }}>{label}</Box>

        <Box sx={{ typography: 'subtitle2' }}>
          {value} / {total}
        </Box>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={percentage}
        color={color}
        sx={{
          height: 7,
          borderRadius: 5,
        }}
      />

      <Box
        sx={{
          mt: 0.5,
          typography: 'caption',
          color: 'text.secondary',
        }}
      >
        {percentage}% of the fleet
      </Box>
    </Box>
  );
}

ProgressRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number,
  total: PropTypes.number,
  color: PropTypes.string,
};

// ----------------------------------------------------------------------

function StatusRow({ label, value, status }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Stack direction="row" spacing={1} alignItems="center">
        <Label variant="soft" color={VEHICLE_STATUS_COLOR[status] || 'default'}>
          {formatStatus(status)}
        </Label>

        <Box sx={{ typography: 'body2' }}>{label}</Box>
      </Stack>

      <Box sx={{ typography: 'subtitle2' }}>{value}</Box>
    </Stack>
  );
}

StatusRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number,
  status: PropTypes.string.isRequired,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversOverviewTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
