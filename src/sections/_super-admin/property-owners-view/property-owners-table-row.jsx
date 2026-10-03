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
import { fDisplayDate, fToNow } from 'src/utils/format-time';

import { PAYOUT_STATUS_COLOR, QUALITY_SCORE_COLOR, VERIFICATION_STATUS_COLOR } from './property-owners-config';

// ----------------------------------------------------------------------

function getQualityLevel(score = 0) {
  if (score >= 90) return 'excellent';
  if (score >= 75) return 'good';
  if (score >= 50) return 'average';

  return 'poor';
}

// ----------------------------------------------------------------------

export const PropertyOwnersTableRow = memo(({ row, serialNumber }) => {
  const router = useRouter();

  const actions = [
    {
      key: 'view',
      icon: 'solar:eye-bold',
      tooltip: 'View Property Owner',
      onClick: () => router.push(paths.superAdminDashboard.propertyOwnerDetails(row._id)),
    },

    {
      key: 'properties',
      icon: 'solar:buildings-2-bold',
      tooltip: 'View Properties',
      onClick: () => router.push(paths.superAdminDashboard.propertyOwnerDetails(row._id)),
    },

    {
      key: 'edit',
      icon: 'solar:pen-bold',
      tooltip: 'Edit Owner',
      onClick: () => router.push(paths.superAdminDashboard.propertyOwnerDetails(row._id)),
    },
  ];

  const properties = row?.properties || [];

  const totalBookings = row?.performance?.totalBookings || 0;

  const rating = row?.performance?.averageRating || 0;

  const responseRate = row?.performance?.responseRate || 0;

  const qualityScores = properties.map((property) => property?.quality?.score || 0).filter(Boolean);

  const qualityScore = qualityScores.length > 0 ? Math.round(qualityScores.reduce((sum, score) => sum + score, 0) / qualityScores.length) : 0;

  const qualityLevel = getQualityLevel(qualityScore);

  return (
    <TableRow
      hover
      tabIndex={-1}
      onClick={() => router.push(paths.superAdminDashboard.propertyOwnerDetails(row._id))}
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

      {/* Owner */}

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
              {row?.email || 'N/A'}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              {row?.city || 'N/A'}
            </Typography>
          </Stack>
        </Stack>
      </TableCell>

      {/* Properties */}

      <TableCell align="center">
        <Stack alignItems="center" spacing={0.25}>
          <Typography variant="subtitle2">{properties.length}</Typography>

          <Typography variant="caption" color="text.disabled">
            {properties.filter((property) => property.status === 'approved').length} live
          </Typography>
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

            <Typography variant="body2">{rating.toFixed(1)}</Typography>

            <Typography variant="caption" color="text.disabled">
              ({totalBookings})
            </Typography>
          </Stack>

          <Typography variant="caption" color="text.secondary">
            {responseRate}% response
          </Typography>
        </Stack>
      </TableCell>

      {/* Verification */}

      <TableCell>
        <Label variant="soft" color={VERIFICATION_STATUS_COLOR[row?.verification?.status] || 'default'}>
          {row?.verification?.status ? row.verification.status.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) : 'Not Started'}
        </Label>
      </TableCell>

      {/* Payout */}

      <TableCell>
        <Stack spacing={0.25}>
          <Label variant="soft" color={PAYOUT_STATUS_COLOR[row?.payout?.status] || 'default'}>
            {row?.payout?.status ? row.payout.status.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) : 'Not Configured'}
          </Label>

          {row?.payout?.accountLast4 && (
            <Typography variant="caption" color="text.disabled">
              •••• {row.payout.accountLast4}
            </Typography>
          )}
        </Stack>
      </TableCell>

      {/* Quality */}

      <TableCell>
        <Stack spacing={0.5}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
            <Typography variant="subtitle2">{qualityScore}</Typography>

            <Label variant="soft" color={QUALITY_SCORE_COLOR[qualityLevel] || 'default'}>
              {qualityLevel}
            </Label>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={qualityScore}
            sx={{
              width: 100,
              height: 5,
              borderRadius: 1,
            }}
          />
        </Stack>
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
            {(row?.payout?.totalEarned || 0).toLocaleString('en-GB', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Typography>

          {row?.payout?.pendingAmount > 0 && (
            <Typography variant="caption" color="warning.main">
              £
              {row.payout.pendingAmount.toLocaleString('en-GB', {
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

PropertyOwnersTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
};

PropertyOwnersTableRow.displayName = 'PropertyOwnersTableRow';
