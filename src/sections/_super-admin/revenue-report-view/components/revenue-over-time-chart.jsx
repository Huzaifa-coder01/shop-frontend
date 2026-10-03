import { useMemo, useState } from 'react';

import Card from '@mui/material/Card';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { fNumber, fShortenNumber } from 'src/utils/format-number';
import { Chart, useChart, ChartLegends } from 'src/components/chart';

import { TRANSACTION_TYPE_COLOR } from '../mocks/mock-data';

export function RevenueOverTimeChart({ title, subheader, data, ...other }) {
  const theme = useTheme();

  const [view, setView] = useState('total');

  const chartColors = data.series.map((item) => theme.palette[TRANSACTION_TYPE_COLOR[item.name]]?.main ?? theme.palette.primary.main);

  const totalSeries = useMemo(
    () => [
      {
        name: 'Total revenue',
        data: data.categories.map((_, index) => data.series.reduce((sum, item) => sum + (item.data[index] || 0), 0)),
      },
    ],
    [data]
  );

  const isStacked = view === 'stacked';
  const chartSeries = isStacked ? data.series : totalSeries;
  const seriesColors = isStacked ? chartColors : [theme.palette.primary.main];

  const chartOptions = useChart({
    chart: { stacked: isStacked },
    colors: seriesColors,
    stroke: { width: isStacked ? 0 : 2.5, curve: 'smooth' },
    xaxis: { categories: data.categories },
    yaxis: { labels: { formatter: (value) => `£${fShortenNumber(value)}` } },
    tooltip: { y: { formatter: (value) => `£${fNumber(value)}` } },
    plotOptions: { bar: { columnWidth: '40%' } },
    ...(!isStacked && {
      fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    }),
  });

  return (
    <Card {...other}>
      <CardHeader
        title={title}
        subheader={subheader}
        action={
          <ToggleButtonGroup
            size="small"
            exclusive
            value={view}
            onChange={(event, newValue) => newValue && setView(newValue)}
          >
            <ToggleButton value="stacked">Stacked</ToggleButton>
            <ToggleButton value="total">Total</ToggleButton>
          </ToggleButtonGroup>
        }
        sx={{
          mb: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          '& .MuiCardHeader-action': { m: 0, mt: { xs: 2, sm: 0 } },
        }}
      />

      {isStacked && <ChartLegends colors={chartColors} labels={data.series.map((item) => item.name)} sx={{ px: 3, gap: 2, flexWrap: 'wrap' }} />}

      <Chart
        key={view}
        type={isStacked ? 'bar' : 'area'}
        series={chartSeries}
        options={chartOptions}
        height={360}
        sx={{ py: 2.5, pl: 1, pr: 2.5 }}
      />
    </Card>
  );
}
