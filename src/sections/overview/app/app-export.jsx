import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { TOP_LISTINGS } from './mocks/mock-data';

export function AppExport() {
  const exportData = useMemo(
    () =>
      TOP_LISTINGS.map((item) => ({
        listing: item.name,
        type: item.type,
        location: item.location,
        bookings: item.bookings,
        revenue: item.revenue,
        rating: item.rating,
        occupancy: item.occupancy,
      })),
    []
  );

  const handleExportCSV = () => {
    if (!exportData.length) return;

    const headers = Object.keys(exportData[0]);

    const rows = exportData.map((item) =>
      headers
        .map((header) => {
          const value = item[header];

          return `"${String(value ?? '').replace(/"/g, '""')}"`;
        })
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = 'dashboard-export.csv';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <Card sx={{ p: 3 }}>
      <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'flex-start', md: 'center' }} justifyContent="space-between" spacing={2}>
        <Box>
          <Typography variant="h6">Export Dashboard Data</Typography>

          <Typography variant="body2" color="text.secondary">
            Export dashboard information for reporting and analysis.
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <Button variant="outlined" size="small" startIcon={<Iconify icon="solar:file-download-bold" />} onClick={handleExportCSV}>
            Export CSV
          </Button>

          <Button variant="outlined" size="small" startIcon={<Iconify icon="solar:printer-bold" />} onClick={handleExportPDF}>
            Export PDF
          </Button>
        </Stack>
      </Stack>
    </Card>
  );
}
