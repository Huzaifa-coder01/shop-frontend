import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Tooltip from '@mui/material/Tooltip';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';

import { fCount } from 'src/utils/formatters';
import { fPKR, fPKRCompact } from 'src/utils/currency';

import { Iconify } from 'src/components/iconify';
import { Chart, useChart } from 'src/components/chart';

import { adminCardSx } from './card-styles';
import { EmptyState } from '../common';

// ----------------------------------------------------------------------
// Single-series charts in the brand hue (no categorical palette needed).
// Every chart has a table view so values are never locked inside the graphic.
// ----------------------------------------------------------------------

export function ChartCard({ title, subtitle, action, children, table, sx }) {
  const [showTable, setShowTable] = useState(false);

  return (
    <Card sx={{ ...adminCardSx, p: { xs: 2, md: 3 }, height: 1, ...sx }}>
      <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2} sx={{ mb: 2 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6" component="h2">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ flexShrink: 0 }}>
          {action}
          {table && (
            <Tooltip title={showTable ? 'Show chart' : 'Show table'}>
              <IconButton size="small" onClick={() => setShowTable((v) => !v)} aria-pressed={showTable} aria-label={showTable ? 'Show chart' : 'Show data table'}>
                <Iconify icon={showTable ? 'solar:chart-2-linear' : 'solar:list-linear'} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
      </Stack>
      {showTable ? table : children}
    </Card>
  );
}

export function SeriesTable({ rows, labelHeader = 'Period', valueHeader = 'Value', format = fCount }) {
  return (
    <Box sx={{ maxHeight: 320, overflowY: 'auto' }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>{labelHeader}</TableCell>
            <TableCell align="right">{valueHeader}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.label}>
              <TableCell>{row.label}</TableCell>
              <TableCell align="right">{format(row.value)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}

function useBaseOptions(categories, format) {
  const theme = useTheme();
  return {
    colors: [theme.palette.primary.main],
    xaxis: {
      categories,
      tickAmount: Math.min(categories.length, 8),
      crosshairs: { show: true, stroke: { color: theme.palette.text.disabled, width: 1, dashArray: 0 } },
      labels: { style: { colors: theme.palette.text.secondary }, hideOverlappingLabels: true, rotate: 0 },
      tooltip: { enabled: false },
    },
    yaxis: { labels: { formatter: format, style: { colors: theme.palette.text.secondary } } },
    grid: { strokeDashArray: 0, borderColor: theme.palette.divider },
    tooltip: { y: { formatter: format }, marker: { show: true } },
  };
}

/** Revenue (or any money series) over time — area with a 10% wash */
export function TrendAreaChart({ data, name = 'Revenue', format = fPKR, axisFormat = fPKRCompact, height = 300 }) {
  const base = useBaseOptions(
    data.map((d) => d.label),
    axisFormat
  );
  const options = useChart({
    ...base,
    // monotone avoids the curve dipping below zero between sparse points
    stroke: { width: 2, curve: 'monotoneCubic', lineCap: 'round' },
    fill: { type: 'solid', opacity: 0.1 },
    markers: { size: 0, hover: { size: 5 }, strokeWidth: 2 },
    tooltip: { ...base.tooltip, y: { formatter: format } },
  });

  if (!data.some((d) => d.value)) return <EmptyState compact icon="solar:chart-2-linear" title="No sales in this period" />;

  return (
    <Chart
      type="area"
      height={height}
      series={[{ name, data: data.map((d) => d.value) }]}
      options={options}
      role="img"
      aria-label={`${name} trend chart. Use the table toggle for exact values.`}
    />
  );
}

/** Counts per period — thin columns from one baseline */
export function CountColumnChart({ data, name = 'Orders', height = 240 }) {
  const base = useBaseOptions(
    data.map((d) => d.label),
    (v) => fCount(Math.round(v))
  );
  const options = useChart({
    ...base,
    stroke: { width: 0 },
    plotOptions: { bar: { columnWidth: '22px', borderRadius: 4, borderRadiusApplication: 'end' } },
    yaxis: { ...base.yaxis, forceNiceScale: true, decimalsInFloat: 0 },
  });

  return <Chart type="bar" height={height} series={[{ name, data: data.map((d) => d.value) }]} options={options} role="img" aria-label={`${name} per period chart`} />;
}

/**
 * Ranked horizontal bars rendered in HTML (crisp labels, no chart library needed).
 * items: [{ label, value, display?, adornment?, replaceLabel? }] — replaceLabel shows only the adornment
 */
export function BarList({ items, format = fPKR, emptyTitle = 'No data yet' }) {
  if (!items.length) return <EmptyState compact icon="solar:chart-square-linear" title={emptyTitle} />;
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <Stack component="ol" spacing={1.75} sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {items.map((item) => (
        <Box component="li" key={item.label}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.75 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ minWidth: 0 }}>
              {item.adornment}
              {!item.replaceLabel && (
                <Typography variant="body2" noWrap>
                  {item.label}
                </Typography>
              )}
            </Stack>
            <Typography variant="subtitle2" sx={{ flexShrink: 0 }}>
              {item.display ?? format(item.value)}
            </Typography>
          </Stack>
          <Tooltip title={`${item.label}: ${item.display ?? format(item.value)}`} placement="top">
            <Box sx={{ height: 8, borderRadius: 1, bgcolor: 'background.neutral' }}>
              <Box
                sx={{
                  height: 1,
                  borderRadius: 1,
                  bgcolor: 'primary.main',
                  width: `${Math.max(2, (item.value / max) * 100)}%`,
                  transition: (theme) => theme.transitions.create('width'),
                }}
              />
            </Box>
          </Tooltip>
        </Box>
      ))}
    </Stack>
  );
}
