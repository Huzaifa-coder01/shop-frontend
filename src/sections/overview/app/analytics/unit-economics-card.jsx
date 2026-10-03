import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import { fShortenNumber } from 'src/utils/format-number';

import { Chart, useChart } from 'src/components/chart';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { UNIT_ECONOMICS } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'channel', label: 'Channel', minWidth: 140 },
  { id: 'customers', label: 'Customers', align: 'right', minWidth: 110 },
  { id: 'cac', label: 'CAC', align: 'right', minWidth: 100 },
  { id: 'ltv', label: 'LTV', align: 'right', minWidth: 100 },
  { id: 'ratio', label: 'LTV : CAC', align: 'right', minWidth: 120 },
];

const money = (value) => `$${Number(value ?? 0).toFixed(2)}`;

// A channel is worth more than it costs once it returns three times the
// cost of winning the customer — the usual line for a healthy business.
const HEALTHY_RATIO = 3;

// ----------------------------------------------------------------------

export function UnitEconomicsCard({ sx, ...other }) {
  const theme = useTheme();

  const ratio = UNIT_ECONOMICS.ltv / UNIT_ECONOMICS.cac;
  const previousRatio = UNIT_ECONOMICS.previousLtv / UNIT_ECONOMICS.previousCac;

  const options = useChart({
    colors: [theme.palette.error.main, theme.palette.success.main],
    stroke: { width: [2, 3], curve: 'smooth' },
    xaxis: { categories: UNIT_ECONOMICS.categories },
    yaxis: { labels: { formatter: (value) => `$${fShortenNumber(value)}` } },
    tooltip: { shared: true, y: { formatter: (value) => money(value) } },
    legend: { show: true },
  });

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader title="Acquisition Cost & Lifetime Value" subheader={`Payback in ${UNIT_ECONOMICS.paybackMonths} months · a channel is healthy above ${HEALTHY_RATIO}:1`} />
      <Stack direction="row" spacing={4} sx={{ px: 3, pt: 3 }}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            CAC
          </Typography>
          <Typography variant="h5">{money(UNIT_ECONOMICS.cac)}</Typography>
          <Typography variant="caption" color="success.main">
            down {money(UNIT_ECONOMICS.previousCac - UNIT_ECONOMICS.cac)}
          </Typography>
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            LTV
          </Typography>
          <Typography variant="h5">{money(UNIT_ECONOMICS.ltv)}</Typography>
          <Typography variant="caption" color="success.main">
            up {money(UNIT_ECONOMICS.ltv - UNIT_ECONOMICS.previousLtv)}
          </Typography>
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            LTV : CAC
          </Typography>
          <Typography variant="h5" color={ratio >= HEALTHY_RATIO ? 'success.main' : 'warning.main'}>
            {ratio.toFixed(1)}:1
          </Typography>
          <Typography variant="caption" color="text.secondary">
            was {previousRatio.toFixed(1)}:1
          </Typography>
        </Box>
      </Stack>
      <Chart
        type="line"
        series={[
          { name: 'CAC', data: UNIT_ECONOMICS.cacSeries },
          { name: 'LTV', data: UNIT_ECONOMICS.ltvSeries },
        ]}
        options={options}
        height={240}
        sx={{ py: 2, pl: 1, pr: 2.5 }}
      />
      <Scrollbar sx={{ maxHeight: 5 * 56 + 56 }}>
        <Table stickyHeader size="small" sx={{ minWidth: 560 }}>
          <TableHeadCustom headLabel={TABLE_HEAD} />

          <TableBody>
            {[...UNIT_ECONOMICS.byChannel]
              .sort((a, b) => b.ltv / b.cac - a.ltv / a.cac)
              .map((row) => {
                const channelRatio = row.ltv / row.cac;

                return (
                  <TableRow key={row.channel} hover>
                    <TableCell>
                      <Typography variant="subtitle2">{row.channel}</Typography>
                    </TableCell>

                    <TableCell align="right">{fShortenNumber(row.customers)}</TableCell>

                    <TableCell align="right">{money(row.cac)}</TableCell>

                    <TableCell align="right">{money(row.ltv)}</TableCell>

                    <TableCell align="right">
                      <Label variant="soft" color={channelRatio >= HEALTHY_RATIO ? 'success' : 'warning'}>
                        {channelRatio.toFixed(1)}:1
                      </Label>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}
