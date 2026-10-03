import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import CardHeader from '@mui/material/CardHeader';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { fNumber } from 'src/utils/format-number';

import { Scrollbar } from 'src/components/scrollbar';
import { TableNoData, TableHeadCustom } from 'src/components/table';

import { REVENUE_BY_GROUP_HEAD } from '../revenue-report-config';

// ----------------------------------------------------------------------

export function RevenueByGroupTable({ title, subheader, rows, ...other }) {
  const router = useRouter();

  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 2 }} />

      <Scrollbar>
        <Table sx={{ minWidth: 560 }}>
          <TableHeadCustom headLabel={REVENUE_BY_GROUP_HEAD} />

          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.key}
                hover
                onClick={() => router.push(paths.superAdminDashboard.groups)}
                sx={{ cursor: 'pointer' }}
              >
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.label}</TableCell>
                <TableCell align="right">{fNumber(row.count)}</TableCell>
                <TableCell align="right">£{fNumber(row.totalFee)}</TableCell>
                <TableCell align="right">£{fNumber(row.avgFee)}</TableCell>
              </TableRow>
            ))}

            <TableNoData notFound={!rows.length} />
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}
