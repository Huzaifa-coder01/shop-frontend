import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Unstable_Grid2';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomTabs } from 'src/components/custom-tabs';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom, TableSelectedAction, useTable } from 'src/components/table';
import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import { useTabs } from 'src/hooks/use-tabs';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { AdminApprovalsTab } from './components/admin-approvals-tab';
import { AdminBulkRoleDialog } from './components/admin-bulk-role-dialog';
import { AdminLiveActivityTab, isOnline } from './components/admin-live-activity-tab';
import { AdminRolesTab } from './components/admin-roles-tab';
import { AdminUserQuickForm } from './components/admin-user-quick-form';
import {
  ADMIN_USER_FILTER_FIELDS,
  DEFAULT_DENSE,
  DEFAULT_FILTERS,
  ENABLE_SORTING,
  SHOW_DENSE_TOGGLE,
  TABLE_HEAD,
  describeLimitChange,
  getEffectiveStatus,
  isAccessExpired,
  planAdminUpdate,
  trend,
} from './admin-users-config';
import { AdminUsersTableRow } from './admin-users-table-row';
import {
  PERMISSION_TEMPLATES,
  getAdmins,
  getApprovals,
  getAuditTrail,
  getRoles,
  recordAdminAction,
  saveAdmins,
  saveApprovals,
  saveRoles,
  submitApproval,
  ADMINS_PREVIOUS_PERIOD,
} from './mocks/mock-data';
import { useCurrentAdmin } from './use-current-admin';

// ----------------------------------------------------------------------

const EXPIRY_CHECK_MS = 60 * 1000;

const SYSTEM_ACTOR = { id: 'System', sessions: [] };

const EMPTY_PERFORMANCE = { approvalsHandled: 0, ticketsClosed: 0, avgResponseMins: 0, slaMet: 0, weekly: { approvals: [0, 0, 0, 0, 0, 0, 0], tickets: [0, 0, 0, 0, 0, 0, 0] } };

function matchesFilters(admin, filterState, now) {
  if (filterState.department !== 'all' && admin.department !== filterState.department) return false;

  if (filterState.role !== 'all' && admin.roleId !== filterState.role) return false;

  if (filterState.status !== 'all' && getEffectiveStatus(admin, now) !== filterState.status) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${admin.name} ${admin.email}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Admins & Roles. State lives here and is mirrored into the mock store so
// the detail page and dashboard see the same edits. No admin-users-api
// exists yet — the store functions are the seam to swap for real calls.
// ----------------------------------------------------------------------

export function AdminCustomersListView() {
  const router = useRouter();
  const currentAdmin = useCurrentAdmin();
  const tabs = useTabs('admins');

  const table = useTable({ defaultOrderBy: 'createdAt', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [admins, setAdmins] = useState(getAdmins);
  const [roles, setRoles] = useState(getRoles);
  const [approvals, setApprovals] = useState(getApprovals);
  const [auditEntries, setAuditEntries] = useState(getAuditTrail);
  const [now, setNow] = useState(() => Date.now());
  const [isLoading, setIsLoading] = useState(true);

  const quickForm = useBoolean();
  const bulkDialog = useBoolean();
  const [editingUser, setEditingUser] = useState(null);
  const [confirm, setConfirm] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    saveAdmins(admins);
  }, [admins]);

  useEffect(() => {
    saveRoles(roles);
  }, [roles]);

  useEffect(() => {
    saveApprovals(approvals);
  }, [approvals]);

  // Re-evaluate temporary access every minute so it lapses on its own
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), EXPIRY_CHECK_MS);
    return () => clearInterval(timer);
  }, []);

  const roleById = useMemo(() => Object.fromEntries(roles.map((role) => [role.id, role])), [roles]);

  // ---------------- audit + maker–checker helpers ----------------

  const record = useCallback(
    (entry, actor = currentAdmin) => {
      recordAdminAction({ actor, ...entry });
      setAuditEntries(getAuditTrail());
    },
    [currentAdmin]
  );

  const updateAdminState = useCallback((id, patch) => {
    setAdmins((prev) => prev.map((admin) => (admin.id === id ? { ...admin, ...patch } : admin)));
  }, []);

  const raiseApproval = useCallback(
    (fields) => {
      const request = submitApproval({ maker: currentAdmin, ...fields });

      setApprovals(getApprovals());
      setAuditEntries(getAuditTrail());

      return request;
    },
    [currentAdmin]
  );

  // End the sessions of anyone whose temporary access has just lapsed
  useEffect(() => {
    const lapsed = admins.filter((admin) => admin.status === 'Active' && isAccessExpired(admin, now) && admin.sessions?.length);
    if (!lapsed.length) return;

    lapsed.forEach((admin) => {
      updateAdminState(admin.id, { sessions: [] });
      record(
        { action: 'Temporary access expired', module: 'admin_users', target: `${admin.name} · signed out`, subjectId: admin.id, severity: 'High', activityType: 'security' },
        SYSTEM_ACTOR
      );
    });
  }, [now, admins, record, updateAdminState]);

  // ---------------- filters ----------------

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

  const filteredData = useMemo(() => admins.filter((admin) => matchesFilters(admin, filters.state, now)), [admins, filters.state, now]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  // The Super Admin can't be bulk-reassigned
  const selectableIds = useMemo(() => filteredData.filter((admin) => !roleById[admin.roleId]?.isSystem).map((admin) => admin.id), [filteredData, roleById]);

  const departmentCounts = useMemo(() => {
    const counts = {};
    admins.forEach((admin) => {
      counts[admin.department] = (counts[admin.department] || 0) + 1;
    });
    return counts;
  }, [admins]);

  const getDepartmentCount = useCallback((value) => (value === 'all' ? admins.length : departmentCounts[value] || 0), [admins, departmentCounts]);

  const departmentFilterField = useMemo(() => ADMIN_USER_FILTER_FIELDS.find((field) => field.key === 'department'), []);

  const toolbarFilterFields = useMemo(
    () =>
      ADMIN_USER_FILTER_FIELDS.filter((field) => field.key !== 'department').map((field) =>
        field.key === 'role' ? { ...field, options: [{ value: 'all', label: 'All Roles' }, ...roles.map((role) => ({ value: role.id, label: role.name }))] } : field
      ),
    [roles]
  );

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key !== 'search' && value !== 'all') list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  // ---------------- stats ----------------

  const onlineCount = useMemo(() => admins.filter(isOnline).length, [admins]);
  const pendingCount = useMemo(() => approvals.filter((request) => request.status === 'Pending').length, [approvals]);
  const temporaryCount = useMemo(() => admins.filter((admin) => admin.accessExpiresAt && !isAccessExpired(admin, now)).length, [admins, now]);

  // ---------------- row actions ----------------

  const handleViewRow = useCallback((row) => router.push(paths.superAdminDashboard.adminUserDetails(row.id)), [router]);

  const handleNewUser = useCallback(() => {
    setEditingUser(null);
    quickForm.onTrue();
  }, [quickForm]);

  const handleEditRow = useCallback(
    (row) => {
      setEditingUser(row);
      quickForm.onTrue();
    },
    [quickForm]
  );

  const handleSaveUser = useCallback(
    ({ tempPassword, ...data }, { isEdit, currentUser }) => {
      const requested = data.approvalLimits;
      const role = roleById[data.roleId];

      if (!isEdit) {
        const nextNumber = Math.max(...admins.map((admin) => Number(admin.id.split('-')[1]))) + 1;
        const newAdmin = {
          ...data,
          id: `ADM-${nextNumber}`,
          status: 'Active',
          overrides: {},
          // New admins start with no approval authority until a checker signs off
          approvalLimits: { refund: 0, payout: 0 },
          twoFactor: false,
          sessions: [],
          lastActiveAt: null,
          performance: EMPTY_PERFORMANCE,
          createdAt: new Date().toISOString(),
        };

        setAdmins((prev) => [newAdmin, ...prev]);
        record({
          action: 'Created administrator',
          module: 'admin_users',
          target: `${newAdmin.name} · ${role?.name}${newAdmin.accessExpiresAt ? ' · temporary access' : ''}`,
          subjectId: newAdmin.id,
          severity: 'Critical',
        });

        if (requested.refund > 0 || requested.payout > 0) {
          raiseApproval({
            type: 'Limit change',
            target: `${newAdmin.name} · ${describeLimitChange({ refund: 0, payout: 0 }, requested)}`,
            reason: 'Initial approval limits for a new administrator.',
            effect: { adminId: newAdmin.id, patch: { approvalLimits: requested } },
          });
          toast.success(`${newAdmin.name} created — approval limits sent for sign-off`);
        } else {
          toast.success(`${newAdmin.name} created`);
        }
        return;
      }

      const { patch, severity, requests } = planAdminUpdate(currentUser, data);

      updateAdminState(currentUser.id, patch);

      record({ action: 'Updated administrator', module: 'admin_users', target: currentUser.name, subjectId: currentUser.id, severity });

      requests.forEach(raiseApproval);

      if (requests.length) toast.info('Saved — sensitive changes were sent to a second admin for approval');
      else toast.success(`${currentUser.name} updated`);
    },
    [admins, roleById, record, raiseApproval, updateAdminState]
  );

  const handleToggleSuspendRow = useCallback(
    (row) => {
      if (row.status === 'Suspended') {
        updateAdminState(row.id, { status: 'Active' });
        record({ action: 'Reactivated administrator', module: 'admin_users', target: row.name, subjectId: row.id, severity: 'High', activityType: 'security' });
        toast.success(`${row.name} reactivated`);
        return;
      }

      setConfirm({
        title: `Suspend ${row.name}?`,
        content: 'They are signed out of every session straight away and can’t sign in until reactivated.',
        actionLabel: 'Suspend',
        onConfirm: () => {
          updateAdminState(row.id, { status: 'Suspended', sessions: [] });
          record({ action: 'Suspended administrator', module: 'admin_users', target: row.name, subjectId: row.id, severity: 'Critical', activityType: 'security' });
          toast.success(`${row.name} suspended`);
        },
      });
    },
    [record, updateAdminState]
  );

  const handleForceLogoutRow = useCallback(
    (row) => {
      const count = row.sessions?.length || 0;

      setConfirm({
        title: `Force logout ${row.name}?`,
        content: `Ends ${count} active session${count === 1 ? '' : 's'}. Their account stays active, so they can sign in again.`,
        actionLabel: 'Force logout',
        onConfirm: () => {
          updateAdminState(row.id, { sessions: [] });
          record({
            action: 'Force-logged out administrator',
            module: 'admin_users',
            target: `${row.name} · ${count} session${count === 1 ? '' : 's'}`,
            subjectId: row.id,
            severity: 'High',
            activityType: 'security',
          });
          toast.success(`${row.name} signed out everywhere`);
        },
      });
    },
    [record, updateAdminState]
  );

  const handleDeactivateRow = useCallback(
    (row) => {
      const alreadyRequested = approvals.some((request) => request.status === 'Pending' && request.type === 'Deactivation' && request.effect?.adminId === row.id);

      if (alreadyRequested) {
        toast.info(`A deactivation request for ${row.name} is already waiting for approval`);
        return;
      }

      setConfirm({
        title: `Request deactivation of ${row.name}?`,
        content: 'Deactivation needs a second administrator’s approval. The account stays as it is until then.',
        actionLabel: 'Send for approval',
        onConfirm: () => {
          raiseApproval({
            type: 'Deactivation',
            target: row.name,
            reason: 'Requested from the admins list.',
            effect: { adminId: row.id, patch: { status: 'Inactive', sessions: [] } },
          });
          toast.info('Deactivation sent for approval');
        },
      });
    },
    [approvals, raiseApproval]
  );

  // ---------------- roles, bulk assignment, approvals ----------------

  const handleSaveRole = useCallback(
    (values, { isEdit, currentRole }) => {
      if (isEdit) {
        setRoles((prev) => prev.map((role) => (role.id === currentRole.id ? { ...role, ...values } : role)));
        record({ action: 'Updated role permissions', module: 'admin_users', target: values.name, severity: 'High' });
        toast.success(`${values.name} updated — applies to its admins immediately`);
        return;
      }

      const newRole = { ...values, id: `ROLE-${Date.now()}`, createdAt: new Date().toISOString() };
      setRoles((prev) => [...prev, newRole]);
      record({ action: 'Created role', module: 'admin_users', target: newRole.name, severity: 'High' });
      toast.success(`${newRole.name} created`);
    },
    [record]
  );

  const selectedAdmins = useMemo(() => admins.filter((admin) => table.selected.includes(admin.id)), [admins, table.selected]);

  const handleBulkAssign = useCallback(
    ({ roleId, resetOverrides }) => {
      const role = roleById[roleId];

      setAdmins((prev) =>
        prev.map((admin) => (table.selected.includes(admin.id) ? { ...admin, roleId, department: role.department, overrides: resetOverrides ? {} : admin.overrides } : admin))
      );

      selectedAdmins.forEach((admin) =>
        record({ action: 'Assigned role (bulk)', module: 'admin_users', target: `${admin.name} → ${role.name}`, subjectId: admin.id, severity: 'High' })
      );

      toast.success(`${role.name} assigned to ${selectedAdmins.length} administrator${selectedAdmins.length === 1 ? '' : 's'}`);
      table.onSelectAllRows(false, []);
    },
    [roleById, selectedAdmins, record, table]
  );

  const handleDecide = useCallback(
    (request, decision, note) => {
      setApprovals((prev) =>
        prev.map((item) =>
          item.id === request.id ? { ...item, status: decision, checkerId: currentAdmin?.id, decidedAt: new Date().toISOString(), decisionNote: note || undefined } : item
        )
      );

      if (decision === 'Approved' && request.effect) updateAdminState(request.effect.adminId, request.effect.patch);

      record({
        action: `${decision} ${request.type.toLowerCase()}`,
        module: request.effect ? 'admin_users' : request.type === 'Payout' ? 'payouts' : 'refunds',
        target: `${request.id} · ${request.target}`,
        subjectId: request.effect?.adminId,
        severity: request.type === 'Deactivation' ? 'Critical' : 'High',
        activityType: 'approval',
      });

      if (decision === 'Approved') toast.success(`${request.id} approved${request.effect ? ' and applied' : ''}`);
      else toast.info(`${request.id} rejected`);
    },
    [currentAdmin, record, updateAdminState]
  );

  // ---------------- render ----------------

  const TABS = [
    { value: 'admins', label: 'Admins', icon: 'solar:users-group-rounded-bold' },
    { value: 'roles', label: 'Roles & Templates', icon: 'solar:shield-user-bold' },
    { value: 'approvals', label: 'Approvals', icon: 'solar:checklist-minimalistic-bold', count: pendingCount },
    { value: 'activity', label: 'Live Activity', icon: 'solar:pulse-2-bold' },
  ];

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Admins & Roles"
          links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Admins & Roles' }]}
          action={
            <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleNewUser}>
              New Administrator
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard item={{ title: 'Administrators', percent: trend(admins.length, ADMINS_PREVIOUS_PERIOD.administrators), total: admins.length, icon: 'solar:users-group-rounded-bold', color: 'primary' }} />
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard item={{ title: 'Online Now', percent: trend(onlineCount, ADMINS_PREVIOUS_PERIOD.onlineNow), total: onlineCount, icon: 'solar:monitor-smartphone-bold', color: 'success' }} />
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard item={{ title: 'Pending Approvals', percent: trend(pendingCount, ADMINS_PREVIOUS_PERIOD.pendingApprovals), total: pendingCount, icon: 'solar:checklist-minimalistic-bold', color: 'warning' }} />
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard item={{ title: 'Temporary Access', percent: trend(temporaryCount, ADMINS_PREVIOUS_PERIOD.temporaryAccess), total: temporaryCount, icon: 'solar:clock-circle-bold', color: 'info' }} />
          </Grid>
        </Grid>

        <Card sx={{ mb: 3 }}>
          <CustomTabs value={tabs.value} onChange={tabs.onChange} sx={{ px: 2.5, overflowX: 'auto' }}>
            {TABS.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                iconPosition="start"
                icon={<Iconify icon={tab.icon} width={20} />}
                label={
                  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
                    {tab.label}
                    {tab.count > 0 && (
                      <Label variant="filled" color="warning">
                        {tab.count}
                      </Label>
                    )}
                  </Box>
                }
              />
            ))}
          </CustomTabs>
        </Card>

        {tabs.value === 'admins' && (
          <Card>
            <StatusTabsFilterWrapper filterField={departmentFilterField} value={filters.state.department} onChange={handleFilterChange} getCount={getDepartmentCount} />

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
              {isLoading && <LinearProgress sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }} />}

              <TableSelectedAction
                dense={table.dense}
                numSelected={table.selected.length}
                rowCount={selectableIds.length}
                onSelectAllRows={(checked) => table.onSelectAllRows(checked, selectableIds)}
                action={
                  <Tooltip title="Assign one role to everyone selected">
                    <Button size="small" variant="contained" startIcon={<Iconify icon="solar:shield-user-bold" width={18} />} onClick={bulkDialog.onTrue}>
                      Assign role
                    </Button>
                  </Tooltip>
                }
              />

              <Scrollbar>
                <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1300 }}>
                  <TableHeadCustom
                    order={table.order}
                    orderBy={table.orderBy}
                    headLabel={TABLE_HEAD}
                    rowCount={selectableIds.length}
                    numSelected={table.selected.length}
                    onSelectAllRows={(checked) => table.onSelectAllRows(checked, selectableIds)}
                    onSort={ENABLE_SORTING ? table.onSort : undefined}
                  />

                  <TableBody>
                    {!isLoading &&
                      paginatedData.map((row, index) => (
                        <AdminUsersTableRow
                          key={row.id}
                          row={row}
                          role={roleById[row.roleId]}
                          serialNumber={table.page * table.rowsPerPage + index + 1}
                          selected={table.selected.includes(row.id)}
                          isSelf={row.id === currentAdmin?.id}
                          onSelectRow={() => table.onSelectRow(row.id)}
                          onViewRow={() => handleViewRow(row)}
                          onEditRow={() => handleEditRow(row)}
                          onToggleSuspendRow={() => handleToggleSuspendRow(row)}
                          onForceLogoutRow={() => handleForceLogoutRow(row)}
                          onDeactivateRow={() => handleDeactivateRow(row)}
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
        )}

        {tabs.value === 'roles' && <AdminRolesTab roles={roles} admins={admins} templates={PERMISSION_TEMPLATES} onSaveRole={handleSaveRole} />}

        {tabs.value === 'approvals' && <AdminApprovalsTab approvals={approvals} admins={admins} roles={roles} currentAdmin={currentAdmin} onDecide={handleDecide} />}

        {tabs.value === 'activity' && <AdminLiveActivityTab admins={admins} roles={roles} currentAdmin={currentAdmin} onForceLogout={handleForceLogoutRow} />}
      </Box>

      <AdminUserQuickForm
        currentUser={editingUser}
        open={quickForm.value}
        onClose={quickForm.onFalse}
        onSave={handleSaveUser}
        roles={roles}
        existingEmails={admins.map((admin) => admin.email)}
      />

      <AdminBulkRoleDialog open={bulkDialog.value} admins={selectedAdmins} roles={roles} onClose={bulkDialog.onFalse} onAssign={handleBulkAssign} />

      <ConfirmDialog
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        title={confirm?.title}
        content={confirm?.content}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              confirm.onConfirm();
              setConfirm(null);
            }}
          >
            {confirm?.actionLabel}
          </Button>
        }
      />
    </>
  );
}
