import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

const formatPercent = (value) => `${value}%`;

const FORMATTERS = {
  number: formatNumber,
  currency: formatCurrency,
  percent: formatPercent,
};

// Used when no `columns` prop is passed, so existing tables render exactly as before
const DEFAULT_COLUMNS = [
  { id: 'bookings', label: 'Bookings', align: 'right', format: 'number' },
  { id: 'revenue', label: 'Revenue', align: 'right', format: 'currency' },
];

const renderCell = (column, item) => {
  if (column.render) return column.render(item);

  const format = FORMATTERS[column.format];

  return format ? format(item[column.id]) : item[column.id];
};

// ----------------------------------------------------------------------

export function AppPerformanceTable({ title, subtitle, data, type, nameLabel, action, columns = DEFAULT_COLUMNS }) {
  const label = nameLabel ?? (type === 'listing' ? 'Listing' : type === 'owner' ? 'Owner' : 'City');

  return (
    <Card sx={{ height: '100%' }}>
      {/* `action` is the way through to the module this table summarises */}
      <Box sx={{ p: 3, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6">{title}</Typography>

          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        {action}
      </Box>

      <Box sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>{label}</TableCell>
              {columns.map((column) => (
                <TableCell key={column.id} align={column.align}>
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((item, index) => (
              <TableRow key={item.id || item.name}>
                <TableCell>{index + 1}</TableCell>

                <TableCell>
                  <Stack>
                    <Typography variant="subtitle2">{item.name}</Typography>

                    {(item.caption ?? item.location) && (
                      <Typography variant="caption" color="text.secondary">
                        {item.caption ?? item.location}
                      </Typography>
                    )}
                  </Stack>
                </TableCell>

                {columns.map((column) => (
                  <TableCell key={column.id} align={column.align}>
                    {renderCell(column, item)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Card>
  );
}
