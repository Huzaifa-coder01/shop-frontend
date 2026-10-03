import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { fDisplayDateTime } from 'src/utils/format-time';

import { RISK_COLOR } from '../../customers-view/customer-config';

// ----------------------------------------------------------------------

export function CustomerOverviewTab({ user }) {
  const recentActivity = user?.activity || [];

  return (
    <Grid container spacing={3}>
      {/* Account Information */}
      <Grid xs={12} md={5}>
        <Stack spacing={3}>
          <Card>
            <CardHeader title="Customer Information" subheader="Basic account information" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row icon="solar:user-bold" label="Full Name" value={user?.name || 'N/A'} />

              <Row icon="solar:letter-bold" label="Email" value={user?.email || 'N/A'} />

              <Row icon="solar:phone-bold" label="Phone" value={user?.phone || 'N/A'} />

              <Row icon="solar:map-point-bold" label="Location" value={user?.city ? `${user.city}, ${user.country || ''}` : 'N/A'} />

              <Row icon="solar:dollar-bold" label="Preferred Currency" value={<Label variant="soft">{user?.preferredCurrency || 'N/A'}</Label>} />

              <Row icon="solar:calendar-bold" label="Joined" value={user?.joinedAt ? fDisplayDateTime(user.joinedAt) : 'N/A'} />
            </Stack>
          </Card>

          <Card>
            <CardHeader title="Risk Profile" subheader="Customer risk assessment" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row
                label="Risk Level"
                value={
                  <Label variant="soft" color={RISK_COLOR[user?.riskLevel] || 'default'}>
                    {user?.riskLevel || 'N/A'}
                  </Label>
                }
              />

              <Row label="Risk Score" value={`${user?.riskScore ?? 0}/100`} />

              <Row label="Open Risk Flags" value={user?.riskFlags?.length ?? 0} />

              <Row label="Account Status" value={<Label variant="soft">{user?.status || 'N/A'}</Label>} />
            </Stack>
          </Card>
        </Stack>
      </Grid>

      {/* Customer Statistics */}
      <Grid xs={12} md={7}>
        <Stack spacing={3}>
          <Grid container spacing={3}>
            <Grid xs={12} sm={6}>
              <MetricCard title="Total Bookings" value={user?.totalBookings ?? 0} subtitle="All bookings" icon="solar:calendar-mark-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard title="Completed Bookings" value={user?.completedBookings ?? 0} subtitle="Successfully completed" icon="solar:check-circle-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard title="Cancelled Bookings" value={user?.cancelledBookings ?? 0} subtitle="Cancelled bookings" icon="solar:close-circle-bold" />
            </Grid>

            <Grid xs={12} sm={6}>
              <MetricCard
                title="Total Reviews"
                value={user?.totalReviews ?? 0}
                subtitle={user?.averageRating ? `${user.averageRating}/5 average rating` : 'No rating'}
                icon="solar:star-bold"
              />
            </Grid>
          </Grid>

          <Card>
            <CardHeader title="Recent Activity" subheader="Latest customer activity" />

            <Stack spacing={2} sx={{ p: 3 }}>
              {recentActivity.length === 0 ? (
                <Box
                  sx={{
                    py: 4,
                    textAlign: 'center',
                    color: 'text.disabled',
                    typography: 'body2',
                  }}
                >
                  No recent activity
                </Box>
              ) : (
                recentActivity.map((item) => <ActivityRow key={item._id} activity={item} />)
              )}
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
          minWidth: 0,
        }}
      >
        {icon && <Iconify icon={icon} width={18} />}

        <span>{label}</span>
      </Stack>

      <Box
        sx={{
          typography: 'subtitle2',
          textAlign: 'right',
          minWidth: 0,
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

        <Box sx={{ minWidth: 0 }}>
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

function ActivityRow({ activity }) {
  return (
    <Stack direction="row" spacing={2} alignItems="flex-start">
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          bgcolor: 'primary.lighter',
          color: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Iconify
          icon={
            activity.type === 'payment'
              ? 'solar:card-transfer-bold'
              : activity.type === 'risk'
                ? 'solar:shield-warning-bold'
                : activity.type === 'account'
                  ? 'solar:user-bold'
                  : 'solar:calendar-mark-bold'
          }
          width={20}
        />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ typography: 'subtitle2' }}>{activity.title}</Box>

        <Box
          sx={{
            typography: 'body2',
            color: 'text.secondary',
            mt: 0.25,
          }}
        >
          {activity.description}
        </Box>

        <Box
          sx={{
            typography: 'caption',
            color: 'text.disabled',
            mt: 0.5,
          }}
        >
          {activity.date ? fDisplayDateTime(activity.date) : 'N/A'}
        </Box>
      </Box>
    </Stack>
  );
}

ActivityRow.propTypes = {
  activity: PropTypes.object.isRequired,
};
