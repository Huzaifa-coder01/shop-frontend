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

import { PAYMENT_STATUS } from '../../customers-view/mocks/mock-data';

// ----------------------------------------------------------------------

const STATUS_COLOR = {
  [PAYMENT_STATUS.PAID]: 'success',
  [PAYMENT_STATUS.PENDING]: 'warning',
  [PAYMENT_STATUS.REFUNDED]: 'info',
  [PAYMENT_STATUS.FAILED]: 'error',
};

const STATUS_LABEL = {
  [PAYMENT_STATUS.PAID]: 'Paid',
  [PAYMENT_STATUS.PENDING]: 'Pending',
  [PAYMENT_STATUS.REFUNDED]: 'Refunded',
  [PAYMENT_STATUS.FAILED]: 'Failed',
};

const TABLE_HEAD = [
  {
    id: 'reference',
    label: 'Payment',
    width: 180,
  },
  {
    id: 'booking',
    label: 'Booking',
  },
  {
    id: 'amount',
    label: 'Amount',
    align: 'right',
  },
  {
    id: 'method',
    label: 'Payment Method',
  },
  {
    id: 'date',
    label: 'Date',
  },
  {
    id: 'status',
    label: 'Status',
  },
];

// ----------------------------------------------------------------------

export function CustomerPaymentsTab({ payments = [] }) {
  if (!payments.length) {
    return (
      <Card>
        <EmptyContent filled title="No payments found" description="This customer does not have any payment history." sx={{ py: 10 }} />
      </Card>
    );
  }

  return (
    <Card>
      <Scrollbar>
        <Table sx={{ minWidth: 900 }}>
          <TableHeadCustom headLabel={TABLE_HEAD} rowCount={payments.length} />

          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment._id} hover>
                {/* Payment Reference */}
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
                      <Iconify icon="solar:card-transfer-bold" width={20} />
                    </Box>

                    <Stack spacing={0.25}>
                      <Box sx={{ typography: 'subtitle2' }}>{payment.reference || 'N/A'}</Box>

                      <Box
                        sx={{
                          typography: 'caption',
                          color: 'text.disabled',
                        }}
                      >
                        ID: {payment._id || 'N/A'}
                      </Box>
                    </Stack>
                  </Stack>
                </TableCell>

                {/* Booking */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:calendar-mark-bold" width={18} sx={{ color: 'text.disabled' }} />

                    <Box
                      sx={{
                        typography: 'body2',
                        fontWeight: 600,
                      }}
                    >
                      {payment.booking || 'N/A'}
                    </Box>
                  </Stack>
                </TableCell>

                {/* Amount */}
                <TableCell
                  align="right"
                  sx={{
                    whiteSpace: 'nowrap',
                    typography: 'subtitle2',
                  }}
                >
                  £{Number(payment.amount || 0).toLocaleString()}
                </TableCell>

                {/* Payment Method */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:card-bold" width={18} sx={{ color: 'text.disabled' }} />

                    <span>{payment.method || 'N/A'}</span>
                  </Stack>
                </TableCell>

                {/* Date */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{payment.date ? fDisplayDateTime(payment.date) : 'N/A'}</TableCell>

                {/* Status */}
                <TableCell>
                  <Label variant="soft" color={STATUS_COLOR[payment.status] || 'default'}>
                    {STATUS_LABEL[payment.status] || payment.status || 'N/A'}
                  </Label>
                </TableCell>
              </TableRow>
            ))}

            <TableNoData notFound={payments.length === 0} />
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}

CustomerPaymentsTab.propTypes = {
  payments: PropTypes.array,
};
