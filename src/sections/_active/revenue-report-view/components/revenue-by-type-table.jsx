import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import CardHeader from '@mui/material/CardHeader';

import { fNumber, fPercent } from 'src/utils/format-number';

import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { TRANSACTION_TYPE_COLOR } from '../mocks/mock-data';
import { REVENUE_BY_TYPE_HEAD } from '../revenue-report-config';

// ----------------------------------------------------------------------

export function RevenueByTypeTable({ title, subheader, rows, ...other }) {
  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 2 }} />

      <Scrollbar>
        <Table sx={{ minWidth: 640 }}>
          <TableHeadCustom headLabel={REVENUE_BY_TYPE_HEAD} />

          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.key} hover>
                <TableCell>
                  <Label variant="soft" color={TRANSACTION_TYPE_COLOR[row.key] || 'default'}>
                    {row.label}
                  </Label>
                </TableCell>
                <TableCell align="right">{fNumber(row.count)}</TableCell>
                <TableCell align="right">£{fNumber(row.totalFee)}</TableCell>
                <TableCell align="right">£{fNumber(row.avgFee)}</TableCell>
                <TableCell align="right">{fPercent(row.percentOfTotal)}</TableCell>
              </TableRow>
            ))}

            <TableNoData notFound={!rows.length} />
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}
