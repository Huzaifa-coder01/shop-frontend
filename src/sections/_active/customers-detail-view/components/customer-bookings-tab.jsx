import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';
import { fDisplayDateTime } from 'src/utils/format-time';

import { BOOKING_STATUS } from '../../customers-view/mocks/mock-data';

// ----------------------------------------------------------------------

const STATUS_COLOR = {
  [BOOKING_STATUS.COMPLETED]: 'success',
  [BOOKING_STATUS.CONFIRMED]: 'info',
  [BOOKING_STATUS.PENDING]: 'warning',
  [BOOKING_STATUS.CANCELLED]: 'error',
};

const STATUS_LABEL = {
  [BOOKING_STATUS.COMPLETED]: 'Completed',
  [BOOKING_STATUS.CONFIRMED]: 'Confirmed',
  [BOOKING_STATUS.PENDING]: 'Pending',
  [BOOKING_STATUS.CANCELLED]: 'Cancelled',
};

const SERVICE_ICON = {
  'Airport Transfer': 'solar:transfer-horizontal-bold',
  'City Tour': 'solar:map-point-wave-bold',
  'Hotel Booking': 'solar:buildings-2-bold',
};

const TABLE_HEAD = [
  {
    id: 'reference',
    label: 'Booking',
    width: 180,
  },
  {
    id: 'service',
    label: 'Service',
  },
  {
    id: 'provider',
    label: 'Provider',
  },
  {
    id: 'date',
    label: 'Date',
  },
  {
    id: 'amount',
    label: 'Amount',
    align: 'right',
  },
  {
    id: 'status',
    label: 'Status',
  },
];

// ----------------------------------------------------------------------

export function CustomerBookingsTab({ bookings = [] }) {
  if (!bookings.length) {
    return (
      <Card>
        <EmptyContent filled title="No bookings found" description="This customer does not have any booking history." sx={{ py: 10 }} />
      </Card>
    );
  }

  return (
    <Card>
      <Scrollbar>
        <Table sx={{ minWidth: 900 }}>
          <TableHeadCustom headLabel={TABLE_HEAD} rowCount={bookings.length} />

          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking._id} hover>
                {/* Booking Reference */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: 1.2,
                        bgcolor: 'primary.lighter',
                        color: 'primary.main',
                      }}
                    >
                      <Iconify icon={SERVICE_ICON[booking.service] || 'solar:calendar-mark-bold'} width={20} />
                    </Box>

                    <Stack spacing={0.25}>
                      <Box sx={{ typography: 'subtitle2' }}>{booking.reference || 'N/A'}</Box>

                      <Box
                        sx={{
                          typography: 'caption',
                          color: 'text.disabled',
                        }}
                      >
                        ID: {booking._id || 'N/A'}
                      </Box>
                    </Stack>
                  </Stack>
                </TableCell>

                {/* Service */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Box sx={{ typography: 'body2', fontWeight: 600 }}>{booking.service || 'N/A'}</Box>
                </TableCell>

                {/* Provider */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:buildings-bold" width={18} sx={{ color: 'text.disabled' }} />

                    <span>{booking.provider || 'N/A'}</span>
                  </Stack>
                </TableCell>

                {/* Date */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{booking.date ? fDisplayDateTime(booking.date) : 'N/A'}</TableCell>

                {/* Amount */}
                <TableCell
                  align="right"
                  sx={{
                    whiteSpace: 'nowrap',
                    typography: 'subtitle2',
                  }}
                >
                  £{Number(booking.amount || 0).toLocaleString()}
                </TableCell>

                {/* Status */}
                <TableCell>
                  <Label variant="soft" color={STATUS_COLOR[booking.status] || 'default'}>
                    {STATUS_LABEL[booking.status] || booking.status || 'N/A'}
                  </Label>
                </TableCell>
              </TableRow>
            ))}

            <TableNoData notFound={bookings.length === 0} />
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}

CustomerBookingsTab.propTypes = {
  bookings: PropTypes.array,
};
