import PropTypes from 'prop-types';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { EmptyContent } from 'src/components/empty-content';
import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { TableHeadCustom } from 'src/components/table';
import { toast } from 'src/components/snackbar';
import { fDisplayDateTime } from 'src/utils/format-time';

const MEMBER_STATUS_COLOR = { Held: 'warning', Releasable: 'info', Released: 'success', Refunded: 'secondary', Disputed: 'error', Pending: 'warning', Failed: 'error' };

const TABLE_HEAD = [
  { id: 'name', label: 'Party' },
  { id: 'amountOwed', label: 'Held Amount', align: 'right' },
  { id: 'paymentMethod', label: 'Settlement' },
  { id: 'status', label: 'Status' },
  { id: 'paidAt', label: 'Updated' },
  { id: 'action', label: '', width: 100 },
];

export function PaymentMemberTable({ members }) {
  if (!members?.length) {
    return <EmptyContent filled title="No members involved" description="This payment is a direct Group Fund charge, so there is no per-member breakdown." sx={{ py: 6 }} />;
  }

  const handleRetry = (currentMember) => () => toast.success(`Retry triggered for ${currentMember.name}`);
  const handleMarkSettled = (currentMember) => () => toast.success(`${currentMember.name} marked as manually released`);

  return (
    <Box sx={{ overflowX: 'auto' }}>
      <Table size="small" sx={{ minWidth: 720 }}>
        <TableHeadCustom headLabel={TABLE_HEAD} rowCount={members.length} />

        <TableBody>
          {members.map((currentMember) => (
            <TableRow key={currentMember.userId}>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar alt={currentMember.name} src={currentMember.avatarUrl} sx={{ width: 32, height: 32, fontSize: 14 }}>
                    {currentMember.name.charAt(0)}
                  </Avatar>
                  <Box component="span" sx={{ typography: 'subtitle2' }}>
                    {currentMember.name}
                  </Box>
                </Stack>
              </TableCell>

              <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                £{currentMember.amountOwed.toLocaleString()}
              </TableCell>

              <TableCell sx={{ whiteSpace: 'nowrap' }}>{currentMember.paymentMethod}</TableCell>

              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                <Stack spacing={0.5}>
                  <Label variant="soft" color={MEMBER_STATUS_COLOR[currentMember.status] || 'default'} sx={{ width: 'fit-content' }}>
                    {currentMember.status}
                  </Label>
                  {currentMember.status === 'Failed' && (
                    <Box component="span" sx={{ typography: 'caption', color: 'error.main' }}>
                      {currentMember.failureReason}
                    </Box>
                  )}
                </Stack>
              </TableCell>

              <TableCell sx={{ whiteSpace: 'nowrap' }}>{currentMember.paidAt ? fDisplayDateTime(currentMember.paidAt) : '—'}</TableCell>

              <TableCell>
                <GenericTableRowActions
                  actions={[
                    {
                      key: 'retry',
                      icon: 'solar:refresh-bold',
                      tooltip: 'Retry',
                      color: 'warning',
                      onClick: handleRetry(currentMember),
                      hidden: currentMember.status !== 'Failed',
                    },
                    {
                      key: 'settle',
                      icon: 'solar:check-circle-bold',
                      tooltip: 'Mark as Manually Released',
                      onClick: handleMarkSettled(currentMember),
                      hidden: ['Released', 'Refunded'].includes(currentMember.status),
                    },
                  ]}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}

PaymentMemberTable.propTypes = {
  members: PropTypes.array,
};
