import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';
import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';

import { NotificationDetailModal } from './components/notification-detail-modal';
import { NotificationQuickForm } from './components/notification-quick-form';
import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, NOTIFICATION_FILTER_FIELDS, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './notifications-config';
import { NotificationsTableRow } from './notifications-table-row';
import { NOTIFICATION_TEMPLATES_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFilters(template, filterState) {
  if (filterState.status !== 'all' && template.status !== filterState.status) return false;

  if (filterState.channel !== 'all' && template.channel !== filterState.channel) return false;

  if (filterState.category !== 'all' && template.category !== filterState.category) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${template.id} ${template.name}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Client-side filter/paginate + local CRUD over NOTIFICATION_TEMPLATES_
// DUMMY_DATA, mirroring the Funds/Disputes/Compliance modules' pattern so
// this rewires to a real comms-templates-api + useDataTable later without
// a rewrite. Unlike those read/act-only modules, this one owns its data
// in state since templates are actually created/edited here.
// ----------------------------------------------------------------------

export function NotificationsListView() {
  const table = useTable({ defaultOrderBy: 'updatedAt', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [templates, setTemplates] = useState(NOTIFICATION_TEMPLATES_DUMMY_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const quickForm = useBoolean();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [editingTemplate, setEditingTemplate] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = useCallback(
    (key, value) => {
      filters.setField(key, value);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleRemoveFilter = useCallback(
    (key) => {
      filters.setField(key, DEFAULT_FILTERS[key]);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleResetFilters = useCallback(() => {
    filters.onResetState();
    table.onResetPage();
  }, [filters, table]);

  const filteredData = useMemo(() => templates.filter((template) => matchesFilters(template, filters.state)), [templates, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const statusCounts = useMemo(() => {
    const counts = {};
    templates.forEach((template) => {
      counts[template.status] = (counts[template.status] || 0) + 1;
    });
    return counts;
  }, [templates]);

  const getStatusCount = useCallback((value) => (value === 'all' ? templates.length : statusCounts[value] || 0), [templates, statusCounts]);

  const statusFilterField = useMemo(() => NOTIFICATION_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => NOTIFICATION_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'channel' && value !== 'all') list.push({ ...field, value, isActive: true });
      if (field.key === 'category' && value !== 'all') list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedTemplate(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  const handleNewTemplate = useCallback(() => {
    setEditingTemplate(null);
    quickForm.onTrue();
  }, [quickForm]);

  const handleEditRow = useCallback(
    (row) => {
      setEditingTemplate(row);
      detailModal.onFalse();
      quickForm.onTrue();
    },
    [detailModal, quickForm]
  );

  const handleSaveTemplate = useCallback((data, { isEdit, currentTemplate }) => {
    if (isEdit) {
      setTemplates((prev) => prev.map((template) => (template.id === currentTemplate.id ? { ...template, ...data, updatedAt: new Date().toISOString() } : template)));
      toast.success(`${currentTemplate.id} updated`);
    } else {
      const newTemplate = {
        ...data,
        id: `TPL-${Math.floor(1000 + Math.random() * 9000)}`,
        createdBy: 'You (Super Admin)',
        lastSentAt: null,
        updatedAt: new Date().toISOString(),
      };
      setTemplates((prev) => [newTemplate, ...prev]);
      toast.success(`${newTemplate.id} created`);
    }
  }, []);

  const handleSendTestRow = useCallback((row) => {
    toast.success(`Test notification sent for ${row.id}`);
  }, []);

  const handleSendBroadcastRow = useCallback((row) => {
    toast.success(`Broadcast queued for ${row.id}`);
    setTemplates((prev) => prev.map((template) => (template.id === row.id ? { ...template, lastSentAt: new Date().toISOString() } : template)));
  }, []);

  const handleToggleArchiveRow = useCallback((row) => {
    const nextStatus = row.status === 'Archived' ? 'Draft' : 'Archived';
    setTemplates((prev) => prev.map((template) => (template.id === row.id ? { ...template, status: nextStatus, updatedAt: new Date().toISOString() } : template)));
    toast.success(`${row.id} ${nextStatus === 'Archived' ? 'archived' : 'restored to Draft'}`);
  }, []);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Notifications"
          links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Notifications' }]}
          action={
            <Button variant="contained" color="primary" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleNewTemplate}>
              New Template
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state.status} onChange={handleFilterChange} getCount={getStatusCount} />

          <FlexibleTableToolbar filterFields={toolbarFilterFields} filterValues={filters.state} onFilterChange={handleFilterChange} />

          {filters.canReset && (
            <FlexibleTableFiltersResult
              activeFilters={activeFilters}
              totalResults={totalRecords}
              onResetFilters={handleResetFilters}
              onRemoveFilter={handleRemoveFilter}
              sx={{ p: 2.5, pt: 0 }}
            />
          )}

          <Box sx={{ position: 'relative' }}>
            {isLoading && (
              <LinearProgress
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  zIndex: 9,
                }}
              />
            )}

            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1100 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={paginatedData.length}
                  onSort={ENABLE_SORTING ? table.onSort : undefined}
                />

                <TableBody>
                  {!isLoading &&
                    paginatedData.map((row, index) => (
                      <NotificationsTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onEditRow={() => handleEditRow(row)}
                        onSendTestRow={() => handleSendTestRow(row)}
                        onSendBroadcastRow={() => handleSendBroadcastRow(row)}
                        onToggleArchiveRow={() => handleToggleArchiveRow(row)}
                      />
                    ))}

                  {isLoading && <TableEmptyRows height={table.dense ? 56 : 76} emptyRows={table.rowsPerPage} />}

                  <TableNoData notFound={!isLoading && paginatedData.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Box>

          <TablePaginationCustom
            page={table.page}
            dense={table.dense}
            count={totalRecords}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            onChangeDense={SHOW_DENSE_TOGGLE ? table.onChangeDense : undefined}
            onRowsPerPageChange={table.onChangeRowsPerPage}
          />
        </Card>
      </Box>

      <NotificationDetailModal
        template={selectedTemplate}
        open={detailModal.value}
        onClose={detailModal.onFalse}
        onEdit={() => handleEditRow(selectedTemplate)}
        onSendTest={() => handleSendTestRow(selectedTemplate)}
        onSendBroadcast={() => handleSendBroadcastRow(selectedTemplate)}
        onToggleArchive={() => handleToggleArchiveRow(selectedTemplate)}
      />

      <NotificationQuickForm currentTemplate={editingTemplate} open={quickForm.value} onClose={quickForm.onFalse} onSave={handleSaveTemplate} />
    </>
  );
}
