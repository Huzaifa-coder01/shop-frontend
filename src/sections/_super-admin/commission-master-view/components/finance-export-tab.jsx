import dayjs from 'dayjs';
import { useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';

import { fDateTime } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { CommissionMasterStatsCards } from './commission-master-stats-cards';

import { EXPORT_DATASETS, EXPORT_FORMATS, computeMonthTotals, fUsd } from '../commission-master-config';
import { ESCROW_LEDGER, MONTHLY_REVENUE, WITHHOLDINGS, getDisputes, getPayoutBatches, getRefundRequests } from '../mocks/mock-finance';

// ----------------------------------------------------------------------

const HISTORY_HEAD = [
  { id: 'file', label: 'File', minWidth: 300 },
  { id: 'dataset', label: 'Dataset', minWidth: 180 },
  { id: 'format', label: 'Format', minWidth: 170 },
  { id: 'rows', label: 'Rows', align: 'right' },
  { id: 'at', label: 'Generated', minWidth: 180 },
];

const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

function downloadCsv(rows, fileName) {
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(','), ...rows.map((row) => headers.map((header) => csvCell(row[header])).join(','))].join('\n');

  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ----------------------------------------------------------------------
// Each dataset produces plain rows; the format then decides the column
// names, because Xero, QuickBooks and Sage each want their own headers.
// ----------------------------------------------------------------------

function buildRows(dataset) {
  if (dataset === 'revenue') {
    return MONTHLY_REVENUE.map((month) => {
      const totals = computeMonthTotals(month);

      return {
        period: month.month,
        description: `Platform revenue — ${month.month}`,
        gmv: month.gmv,
        commission: month.commission,
        serviceFees: month.serviceFees,
        bookingFees: month.bookingFees,
        refunds: month.refunds,
        chargebacks: month.chargebacks,
        gatewayCost: month.gatewayCost,
        amount: totals.net,
      };
    });
  }

  if (dataset === 'escrow') {
    return ESCROW_LEDGER.map((entry) => ({
      period: dayjs(entry.date).format('YYYY-MM-DD'),
      description: `${entry.type} — ${entry.bookingRef} (${entry.city}, ${entry.category})`,
      reference: entry.id,
      gross: entry.gross,
      commission: entry.commission,
      netToOwner: entry.netToOwner,
      gateway: entry.gateway,
      amount: entry.commission,
    }));
  }

  if (dataset === 'payouts') {
    return getPayoutBatches().map((batch) => ({
      period: dayjs(batch.scheduledFor).format('YYYY-MM-DD'),
      description: `Payout ${batch.id} — ${batch.city} (${batch.ownerCount} owners)`,
      reference: batch.id,
      status: batch.status,
      gateway: batch.gateway,
      amount: -batch.amount,
    }));
  }

  if (dataset === 'refunds') {
    return getRefundRequests().map((request) => ({
      period: dayjs(request.requestedAt).format('YYYY-MM-DD'),
      description: `${request.type} ${request.id} — ${request.bookingRef} (${request.city})`,
      reference: request.id,
      status: request.status,
      customer: request.customer,
      amount: -request.amount,
    }));
  }

  if (dataset === 'disputes') {
    return getDisputes().map((dispute) => ({
      period: dayjs(dispute.openedAt).format('YYYY-MM-DD'),
      description: `${dispute.id} — ${dispute.reasonCode} (${dispute.city})`,
      reference: dispute.bookingRef,
      status: dispute.status,
      liability: dispute.liability,
      gateway: dispute.gateway,
      amount: -dispute.amount,
    }));
  }

  return WITHHOLDINGS.map((item) => ({
    period: dayjs(item.appliedAt).format('YYYY-MM-DD'),
    description: `${item.type} — ${item.entityName} (${item.entityRef})`,
    reference: item.id,
    status: item.status,
    city: item.city,
    amount: item.amount,
  }));
}

// Map the plain rows onto each package's expected headers
function applyFormat(rows, format, datasetLabel) {
  if (format === 'xero') {
    return rows.map((row) => ({
      '*Date': row.period,
      '*Amount': row.amount,
      Payee: 'New Insaf Platform',
      Description: row.description,
      Reference: row.reference ?? '',
      'Account code': '200',
    }));
  }

  if (format === 'quickbooks') {
    return rows.map((row) => ({
      Date: row.period,
      'Journal No': row.reference ?? '',
      Memo: row.description,
      Account: datasetLabel,
      Debit: row.amount >= 0 ? row.amount : '',
      Credit: row.amount < 0 ? Math.abs(row.amount) : '',
    }));
  }

  if (format === 'sage') {
    return rows.map((row) => ({
      Type: row.amount >= 0 ? 'SI' : 'SC',
      'Nominal A/C Ref': '4000',
      Date: row.period,
      Details: row.description,
      'Net Amount': Math.abs(row.amount),
      Reference: row.reference ?? '',
    }));
  }

  return rows;
}

// ----------------------------------------------------------------------

export function FinanceExportTab() {
  const [dataset, setDataset] = useState('revenue');
  const [format, setFormat] = useState('csv');
  const [includeZero, setIncludeZero] = useState(true);
  const [history, setHistory] = useState([]);

  const datasetMeta = EXPORT_DATASETS.find((item) => item.value === dataset);
  const formatMeta = EXPORT_FORMATS.find((item) => item.value === format);

  // Filter on the plain rows: once formatted, the amount column is named
  // differently per package (QuickBooks splits it into Debit/Credit).
  const rows = buildRows(dataset).filter((row) => includeZero || Number(row.amount ?? 0) !== 0);
  const preview = applyFormat(rows, format, datasetMeta?.label ?? dataset);

  const handleExport = () => {
    if (!preview.length) {
      toast.error('Nothing to export for this selection');
      return;
    }

    const fileName = `newinsaf-${dataset}-${format}-${dayjs().format('YYYY-MM-DD')}.${formatMeta?.extension ?? 'csv'}`;

    downloadCsv(preview, fileName);

    setHistory((prev) => [{ id: `${Date.now()}`, fileName, dataset: datasetMeta?.label, format: formatMeta?.label, rows: preview.length, at: new Date().toISOString() }, ...prev]);

    toast.success(`${preview.length} rows exported`);
  };

  const previewHeaders = preview.length ? Object.keys(preview[0]) : [];

  // Signed total of the rows currently selected for export
  const selectionValue = rows.reduce((sum, row) => sum + (Number(row.amount) || 0), 0);

  const kpis = [
    { title: 'Rows in this export', total: rows.length, icon: 'solar:list-bold', color: 'info' },
    { title: 'Value of selection', total: selectionValue, format: 'currency', icon: 'solar:wallet-money-bold', color: selectionValue < 0 ? 'error' : 'success' },
    { title: 'Formats Supported', total: EXPORT_FORMATS.length, icon: 'solar:export-bold', color: 'secondary' },
    { title: 'Files Generated', total: history.length, icon: 'solar:file-download-bold', color: history.length ? 'warning' : 'success' },
  ];

  return (
    <>
      <CommissionMasterStatsCards items={kpis} />

      <Grid container spacing={3} sx={{ mt: 0 }}>
        <Grid xs={12} md={4}>
          <Card sx={{ height: 1 }}>
            <CardHeader title="Finance Export" subheader="Hand your accountant a file their software understands" />

            <Stack spacing={2.5} sx={{ p: 3 }}>
              <TextField select label="Dataset" value={dataset} onChange={(event) => setDataset(event.target.value)} helperText={datasetMeta?.description}>
                {EXPORT_DATASETS.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField select label="Format" value={format} onChange={(event) => setFormat(event.target.value)}>
                {EXPORT_FORMATS.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </TextField>

              <FormControlLabel control={<Checkbox checked={includeZero} onChange={(event) => setIncludeZero(event.target.checked)} />} label="Include zero-value rows" />

              <Alert severity="info">
                {preview.length} row{preview.length === 1 ? '' : 's'} ready · {previewHeaders.length} columns
              </Alert>

              <Button variant="contained" startIcon={<Iconify icon="solar:export-bold" />} disabled={!preview.length} onClick={handleExport} sx={{ px: 3 }}>
                Download export
              </Button>
            </Stack>
          </Card>
        </Grid>

        <Grid xs={12} md={8}>
          <Card sx={{ height: 1 }}>
            <CardHeader title="Preview" subheader={`First rows exactly as they will appear in the ${formatMeta?.label} file`} sx={{ mb: 1 }} />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 900 }}>
                <TableHeadCustom headLabel={previewHeaders.map((header) => ({ id: header, label: header, minWidth: 130 }))} rowCount={preview.length} />

                <TableBody>
                  {preview.slice(0, 8).map((row, index) => (
                    <TableRow key={index} hover>
                      {previewHeaders.map((header) => (
                        <TableCell key={header} sx={{ whiteSpace: 'nowrap', typography: 'caption' }}>
                          {typeof row[header] === 'number' ? fUsd(row[header]) : String(row[header] ?? '')}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}

                  <TableNoData notFound={preview.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>

            {preview.length > 8 && (
              <Box sx={{ px: 3, py: 2, typography: 'caption', color: 'text.secondary' }}>Showing 8 of {preview.length} rows — the file contains all of them.</Box>
            )}
          </Card>
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader title="Exports generated this session" sx={{ mb: 1 }} />

            <Scrollbar>
              <Table size="small" sx={{ minWidth: 900 }}>
                <TableHeadCustom headLabel={HISTORY_HEAD} rowCount={history.length} />

                <TableBody>
                  {history.map((item) => (
                    <TableRow key={item.id} hover>
                      <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{item.fileName}</TableCell>
                      <TableCell>{item.dataset}</TableCell>
                      <TableCell>
                        <Label variant="soft" color="info">
                          {item.format}
                        </Label>
                      </TableCell>
                      <TableCell align="right">{item.rows}</TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDateTime(item.at)}</TableCell>
                    </TableRow>
                  ))}

                  <TableNoData notFound={history.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
