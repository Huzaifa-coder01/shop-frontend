import PropTypes from 'prop-types';
import { memo } from 'react';

import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';

import { GroupMembersDialog } from 'src/components/custom-dialog';
import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import EllipsisCellWithTooltip from 'src/components/table/ellipsis-cell-with-tooltip';
import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate } from 'src/utils/format-time';

import {
  BOOKING_TYPE_OPTIONS,
  getBalanceLabel,
  getBookingStatusValue,
  getBookingTypeValue,
  getContributorsCount,
  getGroupByName,
  getLinkedReference,
  NETWORK_ICON,
  STATUS_COLOR,
} from './bookings-config';

const TYPE_COLOR = BOOKING_TYPE_OPTIONS.reduce((acc, option) => {
  acc[option.value] = option.color;
  return acc;
}, {});

function truncateId(id) {
  return id.length > 12 ? `${id.slice(0, 12)}...` : id;
}

export const BookingsTableRow = memo(({ row, serialNumber, onViewRow, onFreezeRow, onForceExpireRow, onCloseRow }) => {
  const membersDialog = useBoolean();

  const handleCopyId = (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(row.id);
    toast.success('Card ID copied to clipboard');
  };

  const bookingType = getBookingTypeValue(row);
  const bookingStatus = getBookingStatusValue(row);
  const canFreeze = bookingStatus === 'instant' || row.status === 'Ready' || row.status === 'Active';

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'freeze', icon: 'solar:snowflake-bold', tooltip: 'Freeze Booking', color: 'info', onClick: onFreezeRow, hidden: !canFreeze },
    {
      key: 'expire',
      icon: 'solar:close-circle-bold',
      tooltip: 'Force Cancel',
      color: 'warning',
      onClick: onForceExpireRow,
      hidden: !(bookingStatus === 'instant' || row.status === 'instant'),
    },
    {
      key: 'close',
      icon: 'solar:card-remove-bold',
      tooltip: 'Close Booking',
      color: 'error',
      onClick: onCloseRow,
      hidden: !(bookingStatus === 'enquiry' || row.status === 'enquiry'),
    },
  ];

  return (
    <>
      <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
        <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }} onClick={(event) => event.stopPropagation()}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Tooltip title={row.id}>
              <span>{truncateId(row.id)}</span>
            </Tooltip>
            <Tooltip title="Copy ID">
              <IconButton size="small" onClick={handleCopyId}>
                <Iconify icon="solar:copy-bold" width={16} />
              </IconButton>
            </Tooltip>
          </Stack>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Label variant="soft" color={TYPE_COLOR[bookingType] || 'default'}>
            {bookingType.charAt(0).toUpperCase() + bookingType.slice(1)}
          </Label>
        </TableCell>

        <EllipsisCellWithTooltip maxWidth="180px">{getLinkedReference(row)}</EllipsisCellWithTooltip>

        <TableCell sx={{ maxWidth: 160, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} onClick={(event) => event.stopPropagation()}>
          <Tooltip title={row.groupName} placement="top" arrow>
            <Link component="button" type="button" variant="body2" underline="hover" sx={{ color: 'text.primary', cursor: 'pointer' }} onClick={membersDialog.onTrue}>
              {row.groupName}
            </Link>
          </Tooltip>
        </TableCell>

        <TableCell>
          <Label variant="soft" color={STATUS_COLOR[bookingStatus] || 'default'}>
            {bookingStatus === 'instant' ? 'Instant' : 'Enquiry'}
          </Label>
        </TableCell>

        <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
          <Stack spacing={0}>
            <span>£{row.balance.toLocaleString()}</span>
            <Stack component="span" sx={{ typography: 'caption', color: 'text.disabled' }}>
              {getBalanceLabel(row)}
            </Stack>
          </Stack>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{getContributorsCount(row)} Contributors</TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.maskedCardNumber}</TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Iconify icon={NETWORK_ICON[row.network] || 'solar:card-bold'} width={28} />
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Stack direction="row" spacing={0.5}>
            <Tooltip title={row.walletProvisioning.applePay.added ? 'Apple Pay added' : 'Apple Pay not added'}>
              <Iconify icon="logos:apple-pay" width={24} sx={{ opacity: row.walletProvisioning.applePay.added ? 1 : 0.25 }} />
            </Tooltip>
            <Tooltip title={row.walletProvisioning.googlePay.added ? 'Google Pay added' : 'Google Pay not added'}>
              <Iconify icon="logos:google-pay" width={24} sx={{ opacity: row.walletProvisioning.googlePay.added ? 1 : 0.25 }} />
            </Tooltip>
          </Stack>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.issuedAt)}</TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.closedAt ? fDisplayDate(row.closedAt) : '—'}</TableCell>

        <TableCell onClick={(event) => event.stopPropagation()}>
          <GenericTableRowActions actions={actions} />
        </TableCell>
      </TableRow>

      <GroupMembersDialog group={getGroupByName(row.groupName)} open={membersDialog.value} onClose={membersDialog.onFalse} />
    </>
  );
});

BookingsTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onFreezeRow: PropTypes.func.isRequired,
  onForceExpireRow: PropTypes.func.isRequired,
  onCloseRow: PropTypes.func.isRequired,
};

BookingsTableRow.displayName = 'BookingsTableRow';
