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

import { PAYOUT_STATUS_COLOR, PROPERTY_STATUS_COLOR, QUALITY_SCORE_COLOR, VERIFICATION_STATUS_COLOR } from '../../property-owners-view/property-owners-config';

// ----------------------------------------------------------------------

export function PropertyOwnerOverviewTab({ owner }) {
  const properties = owner?.properties || [];

  const approvedProperties = properties.filter((property) => property.status === 'approved').length;

  const pendingProperties = properties.filter((property) => property.status === 'pending').length;

  const featuredProperties = properties.filter((property) => property.featured).length;

  const verificationStatus = owner?.verification?.status || owner?.verificationStatus || 'not_started';
  const payoutStatus = owner?.payout?.status || owner?.payoutStatus || 'not_configured';
  const responseRate = owner?.performance?.responseRate ?? owner?.responseRate ?? 0;
  const totalBookings = owner?.performance?.totalBookings ?? owner?.totalBookings ?? 0;
  const completedBookings = owner?.performance?.completedBookings ?? owner?.completedBookings ?? 0;
  const totalEarnings = owner?.payout?.totalEarned ?? owner?.totalEarnings ?? 0;
  const pendingPayout = owner?.payout?.pendingAmount ?? owner?.pendingPayout ?? 0;
  const averageQuality = properties.length
    ? Math.round(properties.reduce((sum, property) => sum + (property?.quality?.score || 0), 0) / properties.length)
    : owner?.qualityScore ?? 0;

  return (
    <Grid container spacing={3}>
      {/* LEFT */}

      <Grid xs={12} md={5}>
        <Stack spacing={3}>
          <Card>
            <CardHeader title="Owner Information" subheader="Property owner account details" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row icon="solar:user-bold" label="Full Name" value={owner?.name || 'N/A'} />

              <Row icon="solar:letter-bold" label="Email" value={owner?.email || 'N/A'} />

              <Row icon="solar:phone-bold" label="Phone" value={owner?.phone || 'N/A'} />

              <Row icon="solar:map-point-bold" label="Location" value={owner?.city ? `${owner.city}, ${owner.country || ''}` : 'N/A'} />

              <Row icon="solar:calendar-bold" label="Joined" value={owner?.joinedAt ? fDisplayDateTime(owner.joinedAt) : 'N/A'} />

              <Row
                icon="solar:shield-check-bold"
                label="Verification"
                value={
                  <Label variant="soft" color={VERIFICATION_STATUS_COLOR[verificationStatus] || 'default'}>
                    {formatStatus(verificationStatus)}
                  </Label>
                }
              />

              <Row
                icon="solar:wallet-money-bold"
                label="Payout Account"
                value={
                  <Label variant="soft" color={PAYOUT_STATUS_COLOR[payoutStatus] || 'default'}>
                    {formatStatus(payoutStatus)}
                  </Label>
                }
              />
            </Stack>
          </Card>

          {/* QUALITY */}

          <Card>
            <CardHeader title="Listing Quality" subheader="Quality score based on listing completeness" />

            <Stack spacing={2.5} sx={{ p: 3 }}>
              <QualityRow label="Overall Quality" value={averageQuality} />

              <QualityRow label="Photo Count" value={properties.reduce((sum, property) => sum + (property?.quality?.photoCount || 0), 0)} />

              <QualityRow label="Description" value={properties.reduce((sum, property) => sum + (property?.quality?.descriptionLength || 0), 0) / Math.max(properties.length, 1)} />

              <QualityRow label="Response Rate" value={responseRate} />
            </Stack>
          </Card>
        </Stack>
      </Grid>

      {/* RIGHT */}

      <Grid xs={12} md={7}>
        <Stack spacing={3}>
          <Grid container spacing={3}>
            <Grid xs={12} sm={6}>
              <MetricCard title="Total Properties" value={properties.length} subtitle="All listings" icon="solar:buildings-2-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard title="Approved" value={approvedProperties} subtitle="Published listings" icon="solar:check-circle-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard title="Pending Approval" value={pendingProperties} subtitle="Awaiting admin review" icon="solar:clipboard-check-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard title="Featured" value={featuredProperties} subtitle="Promoted on home" icon="solar:star-bold" />
            </Grid>
          </Grid>

          {/* PERFORMANCE */}

          <Card>
            <CardHeader title="Owner Performance" subheader="Performance and payout summary" />

            <Grid container spacing={3} sx={{ p: 3 }}>
              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:calendar-mark-bold" label="Total Bookings" value={totalBookings} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:check-circle-bold" label="Completed Bookings" value={completedBookings} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:wallet-money-bold" label="Total Earnings" value={`£${totalEarnings.toLocaleString('en-GB')}`} />
              </Grid>

              <Grid xs={12} sm={6}>
                <PerformanceItem icon="solar:card-transfer-bold" label="Pending Payout" value={`£${pendingPayout.toLocaleString('en-GB')}`} />
              </Grid>
            </Grid>
          </Card>

          {/* PROPERTY SUMMARY */}

          <Card>
            <CardHeader title="Property Status Summary" subheader="Current listing distribution" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <StatusRow label="Approved" value={approvedProperties} status="approved" />

              <StatusRow label="Pending Approval" value={pendingProperties} status="pending" />

              <StatusRow label="Rejected" value={properties.filter((property) => property.status === 'rejected').length} status="rejected" />

              <StatusRow label="Unpublished" value={properties.filter((property) => property.status === 'unpublished').length} status="unpublished" />
            </Stack>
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

function QualityRow({ label, value }) {
  const score = Math.min(Math.max(Number(value) || 0, 0), 100);

  const qualityLevel = score >= 90 ? 'excellent' : score >= 75 ? 'good' : score >= 50 ? 'average' : 'poor';

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
        <Box sx={{ typography: 'body2' }}>{label}</Box>

        <Box sx={{ typography: 'subtitle2' }}>{score}%</Box>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={score}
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
        {formatStatus(qualityLevel)}
      </Box>
    </Box>
  );
}

QualityRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number,
};

// ----------------------------------------------------------------------

function StatusRow({ label, value, status }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Stack direction="row" spacing={1} alignItems="center">
        <Label variant="soft" color={PROPERTY_STATUS_COLOR[status] || 'default'}>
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

PropertyOwnerOverviewTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
