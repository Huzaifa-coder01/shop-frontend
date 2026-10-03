import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { fUsd } from 'src/sections/_super-admin/commission-master-view/commission-master-config';

import { AppModuleLink } from '../app-module-link';
import { PNL_BY_CATEGORY, PNL_BY_CITY, PNL_PERIODS } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'name', label: 'Segment', minWidth: 160 },
  { id: 'gmv', label: 'GMV', align: 'right', minWidth: 130 },
  { id: 'revenue', label: 'Revenue', align: 'right', minWidth: 130 },
  { id: 'costs', label: 'Direct costs', align: 'right', minWidth: 130 },
  { id: 'marketing', label: 'Marketing', align: 'right', minWidth: 120 },
  { id: 'contribution', label: 'Contribution', align: 'right', minWidth: 140 },
  { id: 'margin', label: 'Margin', align: 'right', minWidth: 110 },
];

// What the platform actually keeps once the costs of earning it are out
const contributionOf = (row) => row.revenue - row.costs - row.marketing;
const marginOf = (row) => (row.gmv ? (contributionOf(row) / row.gmv) * 100 : 0);

// ----------------------------------------------------------------------

export function PnlBreakdownCard({ sx, ...other }) {
  const [dimension, setDimension] = useState('city');
  const [period, setPeriod] = useState('month');

  const rows = useMemo(() => {
    const source = dimension === 'city' ? PNL_BY_CITY : PNL_BY_CATEGORY;
    return [...source[period]].sort((a, b) => contributionOf(b) - contributionOf(a));
  }, [dimension, period]);

  const totals = useMemo(
    () =>
      rows.reduce(
        (acc, row) => ({
          gmv: acc.gmv + row.gmv,
          revenue: acc.revenue + row.revenue,
          costs: acc.costs + row.costs,
          marketing: acc.marketing + row.marketing,
        }),
        { gmv: 0, revenue: 0, costs: 0, marketing: 0 }
      ),
    [rows]
  );

  const totalContribution = totals.revenue - totals.costs - totals.marketing;
  const totalMargin = totals.gmv ? (totalContribution / totals.gmv) * 100 : 0;

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Profit & Loss"
        subheader="Revenue less direct and marketing cost — what each segment actually contributes"
        action={<AppModuleLink href={paths.superAdminDashboard.commission} label="Commission Master" />}
      />

      <Stack direction="row" spacing={2} sx={{ px: 3, pt: 3 }}>
        <TextField select size="small" label="Break down by" value={dimension} onChange={(event) => setDimension(event.target.value)} sx={{ minWidth: 160 }}>
          <MenuItem value="city">City</MenuItem>
          <MenuItem value="category">Category</MenuItem>
        </TextField>

        <TextField select size="small" label="Period" value={period} onChange={(event) => setPeriod(event.target.value)} sx={{ minWidth: 160 }}>
          {PNL_PERIODS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Total contribution
          </Typography>
          <Typography variant="h6" color={totalContribution >= 0 ? 'success.main' : 'error.main'}>
            {fUsd(totalContribution)}
          </Typography>
        </Box>
      </Stack>

      <Scrollbar sx={{ mt: 2, maxHeight: 7 * 56 + 56 }}>
        <Table stickyHeader size="small" sx={{ minWidth: 900 }}>
          <TableHeadCustom headLabel={TABLE_HEAD} />

          <TableBody>
            {rows.map((row) => {
              const contribution = contributionOf(row);
              const margin = marginOf(row);

              return (
                <TableRow key={row.id} hover>
                  <TableCell>
                    <Typography variant="subtitle2">{row.name}</Typography>
                  </TableCell>

                  <TableCell align="right">{fUsd(row.gmv)}</TableCell>

                  <TableCell align="right">{fUsd(row.revenue)}</TableCell>

                  <TableCell align="right">
                    <Typography variant="body2" color="text.secondary">
                      −{fUsd(row.costs)}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    <Typography variant="body2" color="text.secondary">
                      −{fUsd(row.marketing)}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    <Typography variant="subtitle2" color={contribution >= 0 ? 'success.main' : 'error.main'}>
                      {fUsd(contribution)}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    <Label variant="soft" color={margin >= 5 ? 'success' : margin >= 2 ? 'warning' : 'error'}>
                      {margin.toFixed(1)}%
                    </Label>
                  </TableCell>
                </TableRow>
              );
            })}

            <TableRow>
              <TableCell>
                <Typography variant="subtitle2">Total</Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle2">{fUsd(totals.gmv)}</Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle2">{fUsd(totals.revenue)}</Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle2">−{fUsd(totals.costs)}</Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle2">−{fUsd(totals.marketing)}</Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="subtitle2" color="success.main">
                  {fUsd(totalContribution)}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Label variant="filled" color="success">
                  {totalMargin.toFixed(1)}%
                </Label>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}
