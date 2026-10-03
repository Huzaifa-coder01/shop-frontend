import PropTypes from 'prop-types';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { useBoolean } from 'src/hooks/use-boolean';
import { varAlpha } from 'src/theme/styles';
import { fDisplayDate, fToNow } from 'src/utils/format-time';

import { OWNER_STATUS_COLOR, PAYOUT_STATUS_COLOR, QUALITY_SCORE_COLOR, VERIFICATION_STATUS_COLOR } from '../../property-owners-view/property-owners-config';

import { PropertyOwnerStatusDialog } from './property-owners-status-dialog';

// ----------------------------------------------------------------------

export function PropertyOwnerDetailHeader({ owner, status, onChangeStatus }) {
  const statusDialog = useBoolean();

  const verificationStatus = owner?.verification?.status || owner?.verificationStatus || 'not_started';
  const payoutStatus = owner?.payout?.status || owner?.payoutStatus || 'not_configured';
  const qualityScore = owner?.properties?.length
    ? Math.round(owner.properties.reduce((total, property) => total + (property?.quality?.score || 0), 0) / owner.properties.length)
    : owner?.qualityScore ?? 0;
  const qualityLevel = qualityScore >= 90 ? 'excellent' : qualityScore >= 75 ? 'good' : qualityScore >= 50 ? 'average' : 'poor';

  const statusColor = OWNER_STATUS_COLOR[status] || 'default';

  const verificationColor = VERIFICATION_STATUS_COLOR[verificationStatus] || 'default';

  const payoutColor = PAYOUT_STATUS_COLOR[payoutStatus] || 'default';

  const qualityColor = QUALITY_SCORE_COLOR[qualityLevel] || 'default';

  const propertyCount = owner?.properties?.length ?? owner?.totalProperties ?? 0;

  return (
    <Card
      sx={{
        p: 3,
        mb: 3,
        top: {
          xs: 'var(--layout-header-mobile-height)',
          md: 'var(--layout-header-desktop-height)',
        },
        zIndex: 20,
        position: 'sticky',
        bgcolor: 'background.paper',
        backgroundImage: (theme) =>
          `linear-gradient(
            135deg,
            ${varAlpha(theme.vars.palette.primary.mainChannel, 0.12)} 0%,
            ${varAlpha(theme.vars.palette.primary.mainChannel, 0.02)} 45%,
            ${theme.vars.palette.background.paper} 100%
          )`,
      }}
    >
      <Stack direction="row" flexWrap="wrap" alignItems="center" rowGap={2.5} columnGap={3}>
        {/* Avatar */}

        <Avatar
          alt={owner?.name}
          src={owner?.avatar}
          sx={{
            width: 72,
            height: 72,
            fontSize: 28,
            bgcolor: (theme) => `${theme.vars.palette[statusColor === 'default' ? 'primary' : statusColor]?.main || theme.vars.palette.primary.main}29`,
          }}
        >
          {owner?.name?.charAt(0)}
        </Avatar>

        {/* Owner Information */}

        <Stack
          spacing={1}
          sx={{
            minWidth: 0,
            flex: '1 1 350px',
          }}
        >
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Box
              sx={{
                typography: 'h6',
              }}
            >
              {owner?.name || 'N/A'}
            </Box>

            <Tooltip title="Update owner status">
              <IconButton size="small" onClick={statusDialog.onTrue}>
                <Iconify icon="solar:pen-bold" width={15} />
              </IconButton>
            </Tooltip>
          </Stack>

          <Stack direction="row" spacing={2.5} flexWrap="wrap">
            <InfoItem icon="solar:letter-bold" value={owner?.email} />

            <InfoItem icon="solar:phone-bold" value={owner?.phone} />

            <InfoItem icon="solar:map-point-bold" value={owner?.city ? `${owner.city}${owner?.country ? `, ${owner.country}` : ''}` : 'N/A'} />
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Label variant="soft" color={statusColor}>
              {status || 'N/A'}
            </Label>

            <Label variant="soft" color={verificationColor}>
              Verification: {formatStatus(verificationStatus)}
            </Label>

            <Label variant="soft" color={payoutColor}>
              Payout: {formatStatus(payoutStatus)}
            </Label>

            <Label variant="soft" color={qualityColor}>
              Quality: {qualityScore}/100
            </Label>
          </Stack>
        </Stack>

        {/* Joined */}

        <Divider
          orientation="vertical"
          flexItem
          sx={{
            display: {
              xs: 'none',
              md: 'block',
            },
          }}
        />

        <Stack direction="row" spacing={4}>
          <Stat label="Properties" value={propertyCount} />

          <Stat label="Bookings" value={owner?.performance?.totalBookings ?? owner?.totalBookings ?? 0} />

          <Stat label="Last Active" value={owner?.lastActive ? fToNow(owner.lastActive) : 'N/A'} />
        </Stack>

        {/* Earnings */}

        <Divider
          orientation="vertical"
          flexItem
          sx={{
            display: {
              xs: 'none',
              md: 'block',
            },
          }}
        />

        <Box
          sx={{
            minWidth: 170,
            textAlign: {
              xs: 'left',
              md: 'right',
            },
          }}
        >
          <Box
            sx={{
              typography: 'body2',
              color: 'text.secondary',
            }}
          >
            Total Earnings
          </Box>

          <Box
            sx={{
              typography: 'h4',
              color: 'primary.main',
            }}
          >
            £
            {(owner?.payout?.totalEarned ?? owner?.totalEarnings ?? 0).toLocaleString('en-GB', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Box>

          <Box
            sx={{
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            Joined {owner?.joinedAt ? fDisplayDate(owner.joinedAt) : 'N/A'}
          </Box>
        </Box>
      </Stack>

      <PropertyOwnerStatusDialog open={statusDialog.value} status={status} onClose={statusDialog.onFalse} onSave={onChangeStatus} />
    </Card>
  );
}

// ----------------------------------------------------------------------

function InfoItem({ icon, value }) {
  return (
    <Stack
      direction="row"
      spacing={0.5}
      alignItems="center"
      sx={{
        color: 'text.secondary',
        typography: 'body2',
      }}
    >
      <Iconify icon={icon} width={16} />

      <span>{value || 'N/A'}</span>
    </Stack>
  );
}

InfoItem.propTypes = {
  icon: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function Stat({ label, value }) {
  return (
    <Box>
      <Box
        sx={{
          typography: 'caption',
          color: 'text.disabled',
        }}
      >
        {label}
      </Box>

      <Box
        sx={{
          typography: 'subtitle2',
          mt: 0.25,
        }}
      >
        {value}
      </Box>
    </Box>
  );
}

Stat.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// ----------------------------------------------------------------------

PropertyOwnerDetailHeader.propTypes = {
  owner: PropTypes.object,
  status: PropTypes.string,
  onChangeStatus: PropTypes.func.isRequired,
};
