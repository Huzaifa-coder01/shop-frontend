import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import { memo } from 'react';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { fDisplayDate, fToNow } from 'src/utils/format-time';

import { KYC_STATUS_COLOR, RISK_COLOR, STATUS_COLOR } from './customer-config';

// ----------------------------------------------------------------------

export const CustomersTableRow = memo(
  ({ row, serialNumber, isEditing, onEditRow, onDeleteRow }) => {
    const router = useRouter();

    const actions = [
      {
        key: 'view',
        icon: 'solar:eye-bold',
        tooltip: 'View Customer',
        onClick: () => router.push(paths.superAdminDashboard.customerDetails(row._id)),
      },
    ];

    return (
      <TableRow hover tabIndex={-1} onClick={() => router.push(paths.superAdminDashboard.customerDetails(row._id))} sx={{ cursor: 'pointer' }}>
        {/* Serial */}
        <TableCell
          sx={{
            whiteSpace: 'nowrap',
          }}
        >
          {serialNumber}
        </TableCell>

        {/* Customer */}
        <TableCell
          sx={{
            whiteSpace: 'nowrap',
            py: 1,
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar alt={row?.name} src={row?.avatar}>
              {row?.name?.charAt(0)}
            </Avatar>

            <Stack spacing={0}>
              <Box
                component="span"
                sx={{
                  typography: 'subtitle2',
                }}
              >
                {row?.name || 'N/A'}
              </Box>

              <Box
                component="span"
                sx={{
                  typography: 'body2',
                  color: 'text.disabled',
                }}
              >
                {row?.email || 'N/A'}
              </Box>
            </Stack>
          </Stack>
        </TableCell>

        {/* Phone */}
        <TableCell
          sx={{
            whiteSpace: 'nowrap',
          }}
        >
          {row?.phone || 'N/A'}
        </TableCell>

        {/* Status */}
        <TableCell>
          <Label variant="soft" color={STATUS_COLOR[row?.status] || 'default'}>
            {row?.status || 'N/A'}
          </Label>
        </TableCell>

        {/* KYC */}
        <TableCell>
          <Label variant="soft" color={KYC_STATUS_COLOR[row?.kycStatus] || 'default'}>
            {row?.kycStatus ? row.kycStatus.replace('_', ' ') : 'N/A'}
          </Label>
        </TableCell>

        {/* Risk */}
        <TableCell>
          <Stack spacing={0.25}>
            <Label variant="soft" color={RISK_COLOR[row?.riskLevel] || 'default'}>
              {row?.riskLevel || 'N/A'}
            </Label>

            {row?.riskScore !== undefined && (
              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.disabled',
                  textAlign: 'center',
                }}
              >
                Score: {row.riskScore}
              </Box>
            )}
          </Stack>
        </TableCell>

        {/* Bookings */}
        <TableCell align="center">{row?.totalBookings ?? 0}</TableCell>

        {/* Total Spent */}
        <TableCell
          sx={{
            whiteSpace: 'nowrap',
          }}
        >
          £
          {(row?.totalSpent ?? 0).toLocaleString('en-GB', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </TableCell>

        {/* Joined */}
        <TableCell
          sx={{
            whiteSpace: 'nowrap',
          }}
        >
          {row?.joinedAt ? fDisplayDate(row.joinedAt) : 'N/A'}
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
  },
  (prevProps, nextProps) =>
    prevProps.row._id === nextProps.row._id &&
    prevProps.row.name === nextProps.row.name &&
    prevProps.row.status === nextProps.row.status &&
    prevProps.row.kycStatus === nextProps.row.kycStatus &&
    prevProps.row.riskLevel === nextProps.row.riskLevel &&
    prevProps.row.riskScore === nextProps.row.riskScore &&
    prevProps.row.totalBookings === nextProps.row.totalBookings &&
    prevProps.row.totalSpent === nextProps.row.totalSpent &&
    prevProps.row.joinedAt === nextProps.row.joinedAt &&
    prevProps.row.lastActive === nextProps.row.lastActive &&
    prevProps.serialNumber === nextProps.serialNumber &&
    prevProps.isEditing === nextProps.isEditing
);

CustomersTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  isEditing: PropTypes.bool,
  onEditRow: PropTypes.func,
  onDeleteRow: PropTypes.func,
};

CustomersTableRow.displayName = 'CustomersTableRow';
