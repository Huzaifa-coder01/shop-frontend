import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';
import { fDisplayDate } from 'src/utils/format-time';
import { fNumber } from 'src/utils/format-number';

import { PAYOUT_BATCHES_HEAD, STATUS_COLOR } from '../payout-config';

export function PayoutBatchesTable({ title, subheader, rows, ...other }) {
  const handleExportRow = (row) => {
    toast.success(`Export of ${row.id} coming soon`);
  };

  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 2 }} />

      <Scrollbar>
        <Table sx={{ minWidth: 1100 }}>
          <TableHeadCustom headLabel={PAYOUT_BATCHES_HEAD} />

          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.id}</TableCell>

                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Tooltip title={row.stripePayoutId}>
                    <span>{row.stripePayoutId.slice(0, 14)}...</span>
                  </Tooltip>
                </TableCell>

                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  {fDisplayDate(row.periodStart)} – {fDisplayDate(row.periodEnd)}
                </TableCell>

                <TableCell align="right">{fNumber(row.transactionCount)}</TableCell>

                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  £{fNumber(row.grossFeeRevenue)}
                </TableCell>

                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  £{fNumber(row.interchangeCost)}
                </TableCell>

                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  £{fNumber(row.processingFee)}
                </TableCell>

                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  <Stack component="span" sx={{ typography: 'subtitle2' }}>
                    £{fNumber(row.netPayout)}
                  </Stack>
                </TableCell>

                <TableCell>
                  <Label variant="soft" color={STATUS_COLOR[row.status] || 'default'}>
                    {row.status}
                  </Label>
                </TableCell>

                <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDate(row.payoutDate)}</TableCell>

                <TableCell align="right">
                  <Tooltip title="Export CSV">
                    <IconButton onClick={() => handleExportRow(row)}>
                      <Iconify icon="solar:download-minimalistic-bold" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}

            <TableNoData notFound={!rows.length} />
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}
