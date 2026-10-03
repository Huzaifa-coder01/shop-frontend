import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TablePaginationCustom } from 'src/components/table';

import { CurrencyFormDialog } from './components/currency-form-dialog';
import { CurrencyStatsCards } from './components/currency-stats-cards';
import { CurrencyTableRow } from './components/currency-table-row';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'currency', label: 'Currency', minWidth: 360 },
  { id: 'symbol', label: 'Symbol', width: 120 },
  { id: 'status', label: 'Status', width: 170, align: 'center' },
  { id: 'default', label: 'Set Default', width: 170, align: 'center' },
  { id: 'action', label: 'Action', width: 130, align: 'center' },
];

const INITIAL_CURRENCIES = [
  { id: 'gbp', name: 'British Pound', code: 'GBP', symbol: '£', enabled: true, isDefault: true },
  { id: 'usd', name: 'US Dollar', code: 'USD', symbol: '$', enabled: true, isDefault: false },
  { id: 'eur', name: 'Euro', code: 'EUR', symbol: '€', enabled: true, isDefault: false },
  { id: 'cad', name: 'Canadian Dollar', code: 'CAD', symbol: '$', enabled: true, isDefault: false },
  { id: 'aud', name: 'Australian Dollar', code: 'AUD', symbol: '$', enabled: false, isDefault: false },
  { id: 'aed', name: 'UAE Dirham', code: 'AED', symbol: 'AED', enabled: true, isDefault: false },
];

const DEFAULT_CURRENCY = {
  name: '',
  code: '',
  symbol: '',
  enabled: true,
  isDefault: false,
};

// ----------------------------------------------------------------------

export default function CurrencyView() {
  const formDialog = useBoolean();

  const [currencies, setCurrencies] = useState(INITIAL_CURRENCIES);
  const [editingCurrency, setEditingCurrency] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const paginatedCurrencies = currencies.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const enabledCurrencies = currencies.filter((currency) => currency.enabled).length;
  const defaultCurrency = currencies.find((currency) => currency.isDefault);

  const handleOpenAddDialog = () => {
    setEditingCurrency(null);
    formDialog.onTrue();
  };

  const handleOpenEditDialog = (row) => {
    setEditingCurrency(row);
    formDialog.onTrue();
  };

  const handleCloseFormDialog = () => {
    formDialog.onFalse();
  };

  const handleDialogExited = () => {
    setEditingCurrency(null);
  };

  const handleSaveCurrency = (payload) => {
    const duplicateCode = currencies.some((currency) => currency.code.toUpperCase() === payload.code.toUpperCase() && currency.id !== editingCurrency?.id);

    if (duplicateCode) {
      return { ok: false, error: `Currency code ${payload.code} already exists.` };
    }

    if (editingCurrency?.isDefault && !payload.isDefault) {
      return {
        ok: false,
        error: 'The current default currency cannot be unset directly. Set another currency as default instead.',
      };
    }

    if (editingCurrency) {
      setCurrencies((prev) => {
        let next = prev.map((currency) => {
          if (currency.id !== editingCurrency.id) return currency;

          return {
            ...currency,
            ...payload,
            enabled: payload.isDefault ? true : payload.enabled,
          };
        });

        if (payload.isDefault) {
          next = next.map((currency) => ({
            ...currency,
            isDefault: currency.id === editingCurrency.id,
            enabled: currency.id === editingCurrency.id ? true : currency.enabled,
          }));
        }

        if (!next.some((currency) => currency.isDefault) && next.length) {
          next = next.map((currency, index) => (index === 0 ? { ...currency, isDefault: true, enabled: true } : currency));
        }

        return next;
      });

      return { ok: true };
    }

    const nextCurrency = {
      ...payload,
      id: `${payload.code.toLowerCase()}-${Date.now()}`,
      enabled: payload.isDefault ? true : payload.enabled,
      isDefault: currencies.length === 0 ? true : payload.isDefault,
    };

    setCurrencies((prev) => {
      if (nextCurrency.isDefault) {
        return [nextCurrency, ...prev.map((currency) => ({ ...currency, isDefault: false }))];
      }

      return [nextCurrency, ...prev];
    });

    setPage(0);

    return { ok: true };
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ px: { xs: 2, md: 5 }, py: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'center' },
          flexDirection: { xs: 'column', md: 'row' },
        }}
      >
        <CustomBreadcrumbs heading="Currency Management" links={[{ name: 'Admin Dashboard', href: paths.superAdminDashboard.root }, { name: 'Currency' }]} sx={{ mb: 0 }} />

        <Button color="primary" variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleOpenAddDialog}>
          Add currency
        </Button>
      </Box>

      <CurrencyStatsCards totalCurrencies={currencies.length} enabledCurrencies={enabledCurrencies} defaultCurrencyCode={defaultCurrency?.code} />

      <Card sx={{ p: 3 }}>
        <Stack spacing={2} direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'stretch', md: 'center' }} justifyContent="space-between" sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h5" sx={{ mb: 0.5 }}>
              Currency list
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Enable or disable currencies, assign the default one, and manage each currency configuration from the edit modal.
            </Typography>
          </Box>
        </Stack>

        <TableContainer sx={{ overflow: 'unset' }}>
          <Scrollbar>
            <Table
              sx={{
                minWidth: 980,
                '& th': { py: 1.75 },
                '& td': { py: 1.5 },
              }}
            >
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {paginatedCurrencies.map((currency) => (
                  <CurrencyTableRow key={currency.id} row={currency} onEdit={handleOpenEditDialog} />
                ))}

                {!currencies.length && (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <Box
                        sx={{
                          py: 8,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'column',
                          gap: 1,
                        }}
                      >
                        <Iconify icon="solar:magnifer-linear" width={32} sx={{ color: 'text.disabled' }} />
                        <Typography variant="subtitle1">No currencies found</Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Try a different search or add a new currency.
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>

        <TablePaginationCustom
          page={page}
          count={currencies.length}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </Card>

      <CurrencyFormDialog
        open={formDialog.value}
        mode={editingCurrency ? 'edit' : 'add'}
        initialValues={editingCurrency || DEFAULT_CURRENCY}
        lockDefaultToggle={!!editingCurrency?.isDefault}
        onClose={handleCloseFormDialog}
        onSave={handleSaveCurrency}
        onExited={handleDialogExited}
      />
    </Box>
  );
}
