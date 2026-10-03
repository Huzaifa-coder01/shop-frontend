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

import { ASSIGNMENT_MODE_META, CAR_OWNER_STATUS_COLOR, COMPLIANCE_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { getFleetSummary } from '../../drivers-view/mocks/mock-data';

import { DriversStatusDialog } from './drivers-status-dialog';

// ----------------------------------------------------------------------

export function DriversDetailHeader({ owner, status, onChangeStatus }) {
  const statusDialog = useBoolean();

  const summary = getFleetSummary(owner);

  const statusColor = CAR_OWNER_STATUS_COLOR[status] || 'default';

  const complianceStatus = summary.expiredDocuments > 0 ? 'expired' : summary.expiringDocuments > 0 ? 'expiring_soon' : 'valid';

  const complianceLabel =
    summary.expiredDocuments > 0 ? `${summary.expiredDocuments} expired` : summary.expiringDocuments > 0 ? `${summary.expiringDocuments} expiring soon` : 'All valid';

  const assignmentMeta = ASSIGNMENT_MODE_META[owner?.assignment?.mode];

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

            <Tooltip title="Suspend or reinstate this owner / driver account">
              <IconButton size="small" onClick={statusDialog.onTrue}>
                <Iconify icon="solar:pen-bold" width={15} />
              </IconButton>
            </Tooltip>
          </Stack>

          <Stack direction="row" spacing={2.5} flexWrap="wrap">
            <InfoItem icon="solar:letter-bold" value={owner?.email} />

            <InfoItem icon="solar:phone-bold" value={owner?.phone} />

            <InfoItem icon="solar:map-point-bold" value={owner?.city ? `${owner.city}${owner?.country ? `, ${owner.country}` : ''}` : 'N/A'} />

            <InfoItem icon="solar:buildings-bold" value={owner?.companyName || 'Individual owner'} />
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Label variant="soft" color={statusColor}>
              {status || 'N/A'}
            </Label>

            <Label variant="soft" color={COMPLIANCE_STATUS_COLOR[complianceStatus] || 'default'}>
              Compliance: {complianceLabel}
            </Label>

            <Label variant="soft" color={assignmentMeta?.color || 'default'}>
              Assignment: {assignmentMeta?.label || 'Not set'}
            </Label>

            {summary.offMarketVehicles > 0 && (
              <Label variant="soft" color="warning">
                {summary.offMarketVehicles} off market
              </Label>
            )}

            {summary.openIncidents > 0 && (
              <Label variant="soft" color="error">
                {summary.openIncidents} open incident{summary.openIncidents > 1 ? 's' : ''}
              </Label>
            )}
          </Stack>
        </Stack>

        {/* Fleet */}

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
          <Stat label="Fleet Size" value={summary.totalVehicles} />

          <Stat label="Drivers" value={summary.totalDrivers} />

          <Stat label="Online Now" value={summary.onlineDrivers + summary.onTripDrivers} />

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
            {(owner?.earnings?.totalEarned ?? 0).toLocaleString('en-GB', {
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

      <DriversStatusDialog open={statusDialog.value} status={status} onClose={statusDialog.onFalse} onSave={onChangeStatus} />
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

DriversDetailHeader.propTypes = {
  owner: PropTypes.object,
  status: PropTypes.string,
  onChangeStatus: PropTypes.func.isRequired,
};
