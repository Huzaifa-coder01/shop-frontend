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

import { FeeConfigurationFormDialog } from './components/fee-configuration-form-dialog';
import { FeeConfigurationStatsCards } from './components/fee-configuration-stats-cards';
import { FeeConfigurationTableRow } from './components/fee-configuration-table-row';
import { DEFAULT_DENSE, DEFAULT_FEE_CONFIG, INITIAL_FEE_CONFIGS, SHOW_DENSE_TOGGLE, TRANSACTION_TYPES } from './fee-configuration-config';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'transactionType', label: 'Transaction type', minWidth: 280 },
  { id: 'feeType', label: 'Fee type', width: 140 },
  { id: 'value', label: 'Fee value', width: 140 },
  { id: 'status', label: 'Status', width: 150, align: 'center' },
  { id: 'action', label: 'Action', width: 100, align: 'center' },
];

export default function FeeConfigurationView() {
  const formDialog = useBoolean();

  const [feeConfigs, setFeeConfigs] = useState(INITIAL_FEE_CONFIGS);
  const [editingFeeConfig, setEditingFeeConfig] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dense, setDense] = useState(DEFAULT_DENSE);

  const paginatedFeeConfigs = feeConfigs.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const activeFeeConfigs = feeConfigs.filter((feeConfig) => feeConfig.enabled).length;
  const percentageFeeConfigs = feeConfigs.filter((feeConfig) => feeConfig.feeType === 'percentage').length;

  const handleOpenAddDialog = () => {
    setEditingFeeConfig(null);
    formDialog.onTrue();
  };

  const handleOpenEditDialog = (row) => {
    setEditingFeeConfig(row);
    formDialog.onTrue();
  };

  const handleCloseFormDialog = () => {
    formDialog.onFalse();
  };

  const handleDialogExited = () => {
    setEditingFeeConfig(null);
  };

  const handleSaveFeeConfig = (payload) => {
    const duplicateType = feeConfigs.some(
      (feeConfig) => feeConfig.transactionType === payload.transactionType && feeConfig.id !== editingFeeConfig?.id
    );

    if (duplicateType) {
      const typeLabel = TRANSACTION_TYPES.find((type) => type.value === payload.transactionType)?.label || payload.transactionType;
      return { ok: false, error: `A fee rule for ${typeLabel} already exists.` };
    }

    if (payload.feeType === 'percentage' && (payload.value < 0 || payload.value > 100)) {
      return { ok: false, error: 'Percentage fee must be between 0 and 100.' };
    }

    if (payload.feeType === 'flat' && payload.value < 0) {
      return { ok: false, error: 'Flat fee cannot be negative.' };
    }

    if (editingFeeConfig) {
      setFeeConfigs((prev) => prev.map((feeConfig) => (feeConfig.id === editingFeeConfig.id ? { ...feeConfig, ...payload } : feeConfig)));
      return { ok: true };
    }

    const nextFeeConfig = {
      ...payload,
      id: `${payload.transactionType}-${Date.now()}`,
    };

    setFeeConfigs((prev) => [nextFeeConfig, ...prev]);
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

  const handleChangeDense = (event) => {
    setDense(event.target.checked);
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
        <CustomBreadcrumbs
          heading="Fee Configuration"
          links={[
            { name: 'Admin Dashboard', href: paths.adminDashboard.root },
            { name: 'Fee Configuration' },
          ]}
          sx={{ mb: 0 }}
        />

        <Button color="primary" variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleOpenAddDialog}>
          Add fee rule
        </Button>
      </Box>

      <FeeConfigurationStatsCards
        totalRules={feeConfigs.length}
        activeRules={activeFeeConfigs}
        percentageRules={percentageFeeConfigs}
      />

      <Card sx={{ p: 3 }}>
        <Stack spacing={2} direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'stretch', md: 'center' }} justifyContent="space-between" sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h5" sx={{ mb: 0.5 }}>
              Fee rules
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Configure a percentage or flat fee per transaction type, and enable or disable each rule from the edit modal.
            </Typography>
          </Box>
        </Stack>

        <TableContainer sx={{ overflow: 'unset' }}>
          <Scrollbar>
            <Table
              size={dense ? 'small' : 'medium'}
              sx={{
                minWidth: 860,
                '& th': { py: 1.75 },
                '& td': { py: 1.5 },
              }}
            >
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {paginatedFeeConfigs.map((feeConfig) => (
                  <FeeConfigurationTableRow key={feeConfig.id} row={feeConfig} onEdit={handleOpenEditDialog} />
                ))}

                {!feeConfigs.length && (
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
                        <Typography variant="subtitle1">No fee rules found</Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Add a fee rule to start charging for a transaction type.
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
          dense={dense}
          count={feeConfigs.length}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onChangeDense={SHOW_DENSE_TOGGLE ? handleChangeDense : undefined}
          onRowsPerPageChange={handleRowsPerPageChange}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </Card>

      <FeeConfigurationFormDialog
        open={formDialog.value}
        mode={editingFeeConfig ? 'edit' : 'add'}
        initialValues={editingFeeConfig || DEFAULT_FEE_CONFIG}
        onClose={handleCloseFormDialog}
        onSave={handleSaveFeeConfig}
        onExited={handleDialogExited}
      />
    </Box>
  );
}
