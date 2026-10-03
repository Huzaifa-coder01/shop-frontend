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

import { AdminUserDetailModal } from './components/admin-user-detail-modal';
import { AdminUserQuickForm } from './components/admin-user-quick-form';
import { ADMIN_USER_FILTER_FIELDS, DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './admin-users-config';
import { AdminUsersTableRow } from './admin-users-table-row';
import { ADMIN_USERS_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFilters(user, filterState) {
  if (filterState.role !== 'all' && user.role !== filterState.role) return false;

  if (filterState.status !== 'all' && user.status !== filterState.status) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${user.name} ${user.email}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Client-side filter/paginate + local CRUD over ADMIN_USERS_DUMMY_DATA,
// mirroring the Notifications module's pattern (it also owns/edits its
// data locally rather than being read/act-only like Funds/Disputes).
// No admin-users-api exists yet, so this rewires to a real one later
// without a structural rewrite.
// ----------------------------------------------------------------------

export function AdminCustomersListView() {
  const table = useTable({ defaultOrderBy: 'createdAt', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [users, setUsers] = useState(ADMIN_USERS_DUMMY_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const quickForm = useBoolean();
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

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

  const filteredData = useMemo(() => users.filter((user) => matchesFilters(user, filters.state)), [users, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const roleCounts = useMemo(() => {
    const counts = {};
    users.forEach((user) => {
      counts[user.role] = (counts[user.role] || 0) + 1;
    });
    return counts;
  }, [users]);

  const getRoleCount = useCallback((value) => (value === 'all' ? users.length : roleCounts[value] || 0), [users, roleCounts]);

  const roleFilterField = useMemo(() => ADMIN_USER_FILTER_FIELDS.find((field) => field.key === 'role'), []);
  const toolbarFilterFields = useMemo(() => ADMIN_USER_FILTER_FIELDS.filter((field) => field.key !== 'role'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'status' && value !== 'all') list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedUser(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  const handleNewUser = useCallback(() => {
    setEditingUser(null);
    quickForm.onTrue();
  }, [quickForm]);

  const handleEditRow = useCallback(
    (row) => {
      setEditingUser(row);
      detailModal.onFalse();
      quickForm.onTrue();
    },
    [detailModal, quickForm]
  );

  const handleSaveUser = useCallback((data, { isEdit, currentUser }) => {
    if (isEdit) {
      setUsers((prev) => prev.map((user) => (user.id === currentUser.id ? { ...user, ...data } : user)));
      toast.success(`${currentUser.id} updated`);
    } else {
      const newUser = {
        ...data,
        id: `ADM-${Math.floor(1000 + Math.random() * 9000)}`,
        lastLogin: null,
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [newUser, ...prev]);
      toast.success(`${newUser.id} created`);
    }
  }, []);

  const handleResetPasswordRow = useCallback((row) => {
    toast.success(`Password reset link sent for ${row.name}`);
  }, []);

  const handleToggleSuspendRow = useCallback((row) => {
    const nextStatus = row.status === 'Suspended' ? 'Active' : 'Suspended';
    setUsers((prev) => prev.map((user) => (user.id === row.id ? { ...user, status: nextStatus } : user)));
    toast.success(`${row.name} ${nextStatus === 'Suspended' ? 'suspended' : 'reactivated'}`);
  }, []);

  const handleRemoveRow = useCallback(
    (row) => {
      if (!window.confirm(`Remove ${row.name}? This cannot be undone.`)) return;
      setUsers((prev) => prev.filter((user) => user.id !== row.id));
      if (selectedUser?.id === row.id) detailModal.onFalse();
      toast.success(`${row.name} removed`);
    },
    [selectedUser, detailModal]
  );

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Admin Users"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Admin Users' }]}
          action={
            <Button variant="contained" color="primary" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleNewUser}>
              New Admin User
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <StatusTabsFilterWrapper filterField={roleFilterField} value={filters.state.role} onChange={handleFilterChange} getCount={getRoleCount} />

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
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1200 }}>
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
                      //   <AdminUsersTableRow
                      //     key={row.id}
                      //     row={row}
                      //     serialNumber={table.page * table.rowsPerPage + index + 1}
                      //     onViewRow={() => handleViewRow(row)}
                      //     onEditRow={() => handleEditRow(row)}
                      //     onResetPasswordRow={() => handleResetPasswordRow(row)}
                      //     onToggleSuspendRow={() => handleToggleSuspendRow(row)}
                      //     onRemoveRow={() => handleRemoveRow(row)}
                      //   />
                      <AdminUsersTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onEditRow={() => handleEditRow(row)}
                        onResetPasswordRow={() => handleResetPasswordRow(row)}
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

      <AdminUserDetailModal
        user={selectedUser}
        open={detailModal.value}
        onClose={detailModal.onFalse}
        onEdit={() => handleEditRow(selectedUser)}
        onResetPassword={() => handleResetPasswordRow(selectedUser)}
        onToggleSuspend={() => handleToggleSuspendRow(selectedUser)}
        onRemove={() => handleRemoveRow(selectedUser)}
      />

      <AdminUserQuickForm currentUser={editingUser} open={quickForm.value} onClose={quickForm.onFalse} onSave={handleSaveUser} />
    </>
  );
}
