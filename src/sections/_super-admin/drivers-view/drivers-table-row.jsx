import PropTypes from 'prop-types';
import { memo } from 'react';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { fToNow } from 'src/utils/format-time';

import { ASSIGNMENT_MODE_META, COMPLIANCE_STATUS_COLOR } from './drivers-config';

import { getFleetSummary } from './mocks/mock-data';

// ----------------------------------------------------------------------

export const DriversTableRow = memo(({ row, serialNumber }) => {
  const router = useRouter();

  const actions = [
    {
      key: 'view',
      icon: 'solar:eye-bold',
      tooltip: 'View Owner / Driver',
      onClick: () => router.push(paths.superAdminDashboard.driverDetails(row._id)),
    },

    {
      key: 'fleet',
      icon: 'solar:bus-bold',
      tooltip: 'View Fleet',
      onClick: () => router.push(paths.superAdminDashboard.driverDetails(row._id)),
    },

    {
      key: 'drivers',
      icon: 'solar:user-id-bold',
      tooltip: 'View Drivers',
      onClick: () => router.push(paths.superAdminDashboard.driverDetails(row._id)),
    },
  ];

  const summary = getFleetSummary(row);

  const approvalQueue = summary.pendingVehicles + summary.pendingDrivers;

  const complianceStatus = summary.expiredDocuments > 0 ? 'expired' : summary.expiringDocuments > 0 ? 'expiring_soon' : 'valid';

  const complianceLabel =
    summary.expiredDocuments > 0 ? `${summary.expiredDocuments} expired` : summary.expiringDocuments > 0 ? `${summary.expiringDocuments} expiring` : 'All valid';

  const assignmentMeta = ASSIGNMENT_MODE_META[row?.assignment?.mode];

  const fleetUtilisation = summary.totalVehicles ? Math.round((summary.activeVehicles / summary.totalVehicles) * 100) : 0;

  return (
    <TableRow
      hover
      tabIndex={-1}
      onClick={() => router.push(paths.superAdminDashboard.driverDetails(row._id))}
      sx={{
        cursor: 'pointer',
      }}
    >
      {/* Serial */}

      <TableCell
        sx={{
          whiteSpace: 'nowrap',
        }}
      >
        {serialNumber}
      </TableCell>

      {/* Owner / Driver */}

      <TableCell
        sx={{
          whiteSpace: 'nowrap',
          py: 1.5,
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            alt={row?.name}
            src={row?.avatar}
            sx={{
              width: 42,
              height: 42,
            }}
          >
            {row?.name?.charAt(0)}
          </Avatar>

          <Stack spacing={0.25}>
            <Typography variant="subtitle2" noWrap>
              {row?.name || 'N/A'}
            </Typography>

            <Typography variant="body2" color="text.disabled" noWrap>
              {row?.companyName || row?.email || 'N/A'}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              {row?.city || 'N/A'} · {row?.ownerType === 'fleet' ? 'Fleet operator' : 'Owner / Driver'}
            </Typography>
          </Stack>
        </Stack>
      </TableCell>

      {/* Fleet */}

      <TableCell align="center">
        <Stack alignItems="center" spacing={0.5}>
          <Typography variant="subtitle2">{summary.totalVehicles}</Typography>

          <Typography variant="caption" color="text.disabled">
            {summary.activeVehicles} live
          </Typography>

          <LinearProgress
            variant="determinate"
            value={fleetUtilisation}
            sx={{
              width: 60,
              height: 5,
              borderRadius: 1,
            }}
          />
        </Stack>
      </TableCell>

      {/* Drivers */}

      <TableCell align="center">
        <Stack alignItems="center" spacing={0.25}>
          <Typography variant="subtitle2">{summary.totalDrivers}</Typography>

          <Typography variant="caption" color="success.main">
            {summary.onlineDrivers + summary.onTripDrivers} online
          </Typography>

          {summary.suspendedDrivers > 0 && (
            <Typography variant="caption" color="error.main">
              {summary.suspendedDrivers} suspended
            </Typography>
          )}
        </Stack>
      </TableCell>

      {/* Approval Queue */}

      <TableCell>
        <Stack spacing={0.5}>
          <Label variant="soft" color={approvalQueue > 0 ? 'warning' : 'success'}>
            {approvalQueue > 0 ? `${approvalQueue} pending` : 'Nothing pending'}
          </Label>

          <Typography variant="caption" color="text.disabled">
            {summary.pendingVehicles} vehicle · {summary.pendingDrivers} driver
          </Typography>
        </Stack>
      </TableCell>

      {/* Compliance */}

      <TableCell>
        <Stack spacing={0.5}>
          <Label variant="soft" color={COMPLIANCE_STATUS_COLOR[complianceStatus] || 'default'}>
            {complianceLabel}
          </Label>

          {summary.offMarketVehicles > 0 && (
            <Typography variant="caption" color="text.disabled">
              {summary.offMarketVehicles} off market
            </Typography>
          )}
        </Stack>
      </TableCell>

      {/* Performance */}

      <TableCell>
        <Stack spacing={0.5}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Box
              component="span"
              sx={{
                color: 'warning.main',
                fontSize: 16,
              }}
            >
              ★
            </Box>

            <Typography variant="body2">{(row?.performance?.averageRating || 0).toFixed(1)}</Typography>

            <Typography variant="caption" color="text.disabled">
              ({row?.performance?.totalTrips || 0})
            </Typography>
          </Stack>

          <Typography variant="caption" color="text.secondary">
            {row?.performance?.acceptanceRate || 0}% accept · {row?.performance?.completionRate || 0}% complete
          </Typography>
        </Stack>
      </TableCell>

      {/* Assignment */}

      <TableCell>
        <Label variant="soft" color={assignmentMeta?.color || 'default'}>
          {assignmentMeta?.label || 'Not set'}
        </Label>
      </TableCell>

      {/* Earnings */}

      <TableCell
        sx={{
          whiteSpace: 'nowrap',
        }}
      >
        <Stack spacing={0.25}>
          <Typography variant="subtitle2">
            £
            {(row?.earnings?.totalEarned || 0).toLocaleString('en-GB', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Typography>

          {row?.earnings?.pendingAmount > 0 && (
            <Typography variant="caption" color="warning.main">
              £
              {row.earnings.pendingAmount.toLocaleString('en-GB', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              pending
            </Typography>
          )}
        </Stack>
      </TableCell>

      {/* Last Active */}

      <TableCell
        sx={{
          whiteSpace: 'nowrap',
        }}
      >
        {row?.lastActive ? fToNow(row.lastActive) : 'N/A'}
      </TableCell>

      {/* Actions */}

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

DriversTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
};

DriversTableRow.displayName = 'DriversTableRow';
