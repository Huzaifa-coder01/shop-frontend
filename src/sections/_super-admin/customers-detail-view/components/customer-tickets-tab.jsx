import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';

import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';
import { fDisplayDate } from 'src/utils/format-time';

import { TICKET_STATUS } from '../../customers-view/mocks/mock-data';

import { StatCard } from './stat-card';

// ----------------------------------------------------------------------

const STATUS_COLOR = {
  [TICKET_STATUS.OPEN]: 'error',
  [TICKET_STATUS.IN_PROGRESS]: 'warning',
  [TICKET_STATUS.RESOLVED]: 'success',
};

const STATUS_LABEL = {
  [TICKET_STATUS.OPEN]: 'Open',
  [TICKET_STATUS.IN_PROGRESS]: 'In Progress',
  [TICKET_STATUS.RESOLVED]: 'Resolved',
};

const PRIORITY_COLOR = {
  low: 'default',
  medium: 'warning',
  high: 'error',
};

const PRIORITY_LABEL = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

const TABLE_HEAD = [
  {
    id: 'reference',
    label: 'Ticket',
    width: 190,
  },
  {
    id: 'subject',
    label: 'Subject',
  },
  {
    id: 'category',
    label: 'Category',
  },
  {
    id: 'priority',
    label: 'Priority',
  },
  {
    id: 'status',
    label: 'Status',
  },
  {
    id: 'createdAt',
    label: 'Created',
  },
];

// ----------------------------------------------------------------------

export function CustomerTicketsTab({ tickets = [] }) {
  const totalTickets = tickets.length;

  const openTickets = tickets.filter((ticket) => ticket.status === TICKET_STATUS.OPEN).length;

  const inProgressTickets = tickets.filter((ticket) => ticket.status === TICKET_STATUS.IN_PROGRESS).length;

  const resolvedTickets = tickets.filter((ticket) => ticket.status === TICKET_STATUS.RESOLVED).length;

  if (!tickets.length) {
    return (
      <Card>
        <EmptyContent filled title="No tickets found" description="This customer has not submitted any support tickets." sx={{ py: 10 }} />
      </Card>
    );
  }

  return (
    <Stack spacing={3}>
      {/* Ticket Statistics */}
      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <StatCard title="Total Tickets" value={totalTickets} icon="solar:ticket-bold" color="primary" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatCard title="Open" value={openTickets} icon="solar:ticket-bold" color="error" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatCard title="In Progress" value={inProgressTickets} icon="solar:hourglass-bold" color="warning" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatCard title="Resolved" value={resolvedTickets} icon="solar:check-circle-bold" color="success" />
        </Grid>
      </Grid>

      {/* Tickets Table */}
      <Card>
        <CardHeader title="Support Tickets" subheader={`${totalTickets} ticket${totalTickets !== 1 ? 's' : ''} submitted by this customer`} />

        <Scrollbar>
          <Table sx={{ minWidth: 950 }}>
            <TableHeadCustom headLabel={TABLE_HEAD} rowCount={tickets.length} />

            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket._id} hover>
                  {/* Ticket Reference */}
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
                        <Iconify icon="solar:ticket-bold" width={20} />
                      </Box>

                      <Stack spacing={0.25}>
                        <Box sx={{ typography: 'subtitle2' }}>{ticket.reference || 'N/A'}</Box>

                        <Box
                          sx={{
                            typography: 'caption',
                            color: 'text.disabled',
                          }}
                        >
                          ID: {ticket._id || 'N/A'}
                        </Box>
                      </Stack>
                    </Stack>
                  </TableCell>

                  {/* Subject */}
                  <TableCell sx={{ minWidth: 220 }}>
                    <Box
                      sx={{
                        typography: 'subtitle2',
                      }}
                    >
                      {ticket.subject || 'N/A'}
                    </Box>
                  </TableCell>

                  {/* Category */}
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Iconify icon="solar:folder-with-files-bold" width={18} sx={{ color: 'text.disabled' }} />

                      <span>{ticket.category || 'N/A'}</span>
                    </Stack>
                  </TableCell>

                  {/* Priority */}
                  <TableCell>
                    <Label variant="soft" color={PRIORITY_COLOR[ticket.priority] || 'default'}>
                      {PRIORITY_LABEL[ticket.priority] || ticket.priority || 'N/A'}
                    </Label>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <Label variant="soft" color={STATUS_COLOR[ticket.status] || 'default'}>
                      {STATUS_LABEL[ticket.status] || ticket.status || 'N/A'}
                    </Label>
                  </TableCell>

                  {/* Created Date */}
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{ticket.createdAt ? fDisplayDate(ticket.createdAt) : 'N/A'}</TableCell>
                </TableRow>
              ))}

              <TableNoData notFound={tickets.length === 0} />
            </TableBody>
          </Table>
        </Scrollbar>
      </Card>
    </Stack>
  );
}

CustomerTicketsTab.propTypes = {
  tickets: PropTypes.array,
};
