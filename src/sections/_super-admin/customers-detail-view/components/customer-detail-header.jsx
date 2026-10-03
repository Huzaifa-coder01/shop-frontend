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

import { KYC_STATUS_COLOR, RISK_COLOR, STATUS_COLOR } from '../../customers-view/customer-config';

import { CustomerStatusDialog } from './customer-status-dialog';

// ----------------------------------------------------------------------

export function CustomerDetailHeader({ user, status, onChangeStatus }) {
  const statusDialog = useBoolean();

  const statusColor = STATUS_COLOR[status] || 'default';
  const kycColor = KYC_STATUS_COLOR[user?.kycStatus] || 'default';
  const riskColor = RISK_COLOR[user?.riskLevel] || 'default';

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
        <Avatar
          alt={user?.name}
          src={user?.avatar}
          sx={{
            width: 72,
            height: 72,
            fontSize: 28,
            bgcolor: (theme) => `${theme.vars.palette[statusColor === 'default' ? 'primary' : statusColor]?.main || theme.vars.palette.primary.main}29`,
          }}
        >
          {user?.name?.charAt(0)}
        </Avatar>

        <Stack
          spacing={1}
          sx={{
            minWidth: 0,
            flex: '1 1 300px',
          }}
        >
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Box sx={{ typography: 'h6' }}>{user?.name || 'N/A'}</Box>

            <Tooltip title="Update status">
              <IconButton size="small" onClick={statusDialog.onTrue}>
                <Iconify icon="solar:pen-bold" width={15} />
              </IconButton>
            </Tooltip>
          </Stack>

          <Stack direction="row" spacing={2.5} flexWrap="wrap">
            <Stack
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={{
                color: 'text.secondary',
                typography: 'body2',
              }}
            >
              <Iconify icon="solar:letter-bold" width={16} />

              <span>{user?.email || 'N/A'}</span>
            </Stack>

            <Stack
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={{
                color: 'text.secondary',
                typography: 'body2',
              }}
            >
              <Iconify icon="solar:phone-bold" width={16} />

              <span>{user?.phone || 'N/A'}</span>
            </Stack>

            <Stack
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={{
                color: 'text.secondary',
                typography: 'body2',
              }}
            >
              <Iconify icon="solar:map-point-bold" width={16} />

              <span>
                {user?.city || 'N/A'}
                {user?.country ? `, ${user.country}` : ''}
              </span>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Label variant="soft" color={statusColor}>
              {status || 'N/A'}
            </Label>

            <Label variant="soft" color={kycColor}>
              KYC: {user?.kycStatus || 'N/A'}
            </Label>

            <Label variant="soft" color={riskColor}>
              Risk: {user?.riskLevel || 'N/A'}
            </Label>
          </Stack>
        </Stack>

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
          <Box>
            <Box
              sx={{
                typography: 'caption',
                color: 'text.disabled',
              }}
            >
              Joined
            </Box>

            <Box
              sx={{
                typography: 'subtitle2',
                mt: 0.25,
              }}
            >
              {user?.joinedAt ? fDisplayDate(user.joinedAt) : 'N/A'}
            </Box>
          </Box>

          <Box>
            <Box
              sx={{
                typography: 'caption',
                color: 'text.disabled',
              }}
            >
              Last Active
            </Box>

            <Box
              sx={{
                typography: 'subtitle2',
                mt: 0.25,
              }}
            >
              {user?.lastActive ? fToNow(user.lastActive) : 'N/A'}
            </Box>
          </Box>
        </Stack>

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
            minWidth: 150,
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
            Wallet Balance
          </Box>

          <Box
            sx={{
              typography: 'h4',
              color: 'primary.main',
            }}
          >
            £{(user?.walletBalance ?? 0).toLocaleString()}
          </Box>

          <Box
            sx={{
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            Risk Score: {user?.riskScore ?? 0}/100
          </Box>
        </Box>
      </Stack>

      <CustomerStatusDialog open={statusDialog.value} status={status} onClose={statusDialog.onFalse} onSave={onChangeStatus} />
    </Card>
  );
}

CustomerDetailHeader.propTypes = {
  user: PropTypes.object,
  status: PropTypes.string,
  onChangeStatus: PropTypes.func.isRequired,
};
