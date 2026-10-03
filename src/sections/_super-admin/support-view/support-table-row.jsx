import { Avatar, Box, Link, Stack } from '@mui/material';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import { memo } from 'react';
import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import EllipsisCellWithTooltip from 'src/components/table/ellipsis-cell-with-tooltip';
import { useBoolean } from 'src/hooks/use-boolean';
import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';
import { fDate, formatStr } from 'src/utils/format-time';
import QuickSupportReply from './components/quick-support-reply';
import { STATUS_OPTIONS } from './supports-list-view';

export const SupportTableRow = memo(
  ({ row, serialNumber, onDeleteRow, onViewRow }) => {
    const reply = useBoolean();
    const router = useRouter();

    const actions = [
      {
        key: 'view',
        icon: 'solar:eye-bold',
        tooltip: 'View Details',
        onClick: onViewRow,
      },
      {
        key: 'reply',
        icon: 'tabler:message-filled',
        tooltip: 'Reply with canned response',
        color: reply.value ? 'inherit' : 'default',
        onClick: () => {
          reply.onTrue();
        },
      },
    ];

    const priorityColor =
      {
        urgent: 'error',
        high: 'warning',
        medium: 'info',
        low: 'success',
      }[row.priority] || 'default';

    const slaOverdue = row.slaDueAt && new Date(row.slaDueAt).getTime() < Date.now() && row.status !== 'resolved';

    return (
      <>
        <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
          <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

          <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.ticketId || row._id}</TableCell>

          <TableCell>
            <Stack spacing={2} direction="row" alignItems="center">
              <Avatar alt={row.name} src={row.avatar} />

              <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
                <Link
                  color="inherit"
                  sx={{ cursor: 'pointer' }}
                  onClick={(event) => {
                    event.stopPropagation();
                    router.push(paths.dashboard.customers.details(1));
                  }}
                >
                  {row.name}
                </Link>

                <Box component="span" sx={{ color: 'text.disabled' }}>
                  {row.email}
                </Box>
              </Stack>
            </Stack>
          </TableCell>

          <TableCell>
            <Label variant="soft" color={priorityColor}>
              {row.priority || 'medium'}
            </Label>
          </TableCell>

          <EllipsisCellWithTooltip maxWidth="180px">{row?.subject || 'N/A'}</EllipsisCellWithTooltip>

          <TableCell sx={{ whiteSpace: 'nowrap', color: slaOverdue ? 'error.main' : 'text.primary' }}>
            {row.slaDueAt ? fDate(row.slaDueAt, formatStr.paramCase.date) : 'N/A'}
          </TableCell>

          <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.assignedTo || 'Unassigned'}</TableCell>

          <TableCell>
            <Label variant="soft" color={STATUS_OPTIONS.find((option) => option.value === row.status)?.color || 'default'}>
              {row.status || 'N/A'}
            </Label>
          </TableCell>

          <EllipsisCellWithTooltip maxWidth="220px">
            {row.refundAmount ? `Refund $${row.refundAmount}` : row.satisfaction ? `Satisfaction ${row.satisfaction}/5` : row.internalNote || 'Awaiting update'}
          </EllipsisCellWithTooltip>

          <TableCell onClick={(event) => event.stopPropagation()}>
            <Box sx={{ alignItems: 'center', display: 'flex', justifyContent: 'center' }}>
              <GenericTableRowActions actions={actions} />
            </Box>
          </TableCell>
        </TableRow>

        <QuickSupportReply open={reply.value} onclose={() => reply.onFalse()} />
      </>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.row._id === nextProps.row._id &&
      prevProps.row.ticketId === nextProps.row.ticketId &&
      prevProps.row.name === nextProps.row.name &&
      prevProps.row.status === nextProps.row.status &&
      prevProps.row.priority === nextProps.row.priority &&
      prevProps.row.assignedTo === nextProps.row.assignedTo &&
      prevProps.row.slaDueAt === nextProps.row.slaDueAt &&
      prevProps.serialNumber === nextProps.serialNumber
    );
  }
);

SupportTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onDeleteRow: PropTypes.func.isRequired,
  onViewRow: PropTypes.func.isRequired,
};

SupportTableRow.displayName = 'SupportTableRow';
