import dayjs from 'dayjs';
import { useCallback, useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Tab from '@mui/material/Tab';

import { useParams } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomTabs } from 'src/components/custom-tabs';
import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';
import { toast } from 'src/components/snackbar';
import { useBoolean } from 'src/hooks/use-boolean';
import { useTabs } from 'src/hooks/use-tabs';

import {
  MODULE_LABEL,
  PERMISSION_ACTIONS,
  describeLimitChange,
  getEffectivePermissions,
  hasPermission,
  permissionKey,
  planAdminUpdate,
} from '../admin-users-view/admin-users-config';
import { AdminAuditTrailTab } from '../admin-users-view/components/admin-audit-trail-tab';
import { AdminUserQuickForm } from '../admin-users-view/components/admin-user-quick-form';
import { getActivity, getAdminById, getAdmins, getApprovals, getAuditTrail, getRoles, recordAdminAction, submitApproval, updateAdmin } from '../admin-users-view/mocks/mock-data';
import { useCurrentAdmin } from '../admin-users-view/use-current-admin';
import { AdminActivityTab } from './components/admin-activity-tab';
import { AdminDetailHeader } from './components/admin-detail-header';
import { AdminLimitsDialog } from './components/admin-limits-dialog';
import { AdminOverviewTab } from './components/admin-overview-tab';
import { AdminPerformanceTab } from './components/admin-performance-tab';
import { AdminPermissionsTab } from './components/admin-permissions-tab';

// ----------------------------------------------------------------------

const TABS = [
  { value: 'overview', label: 'Overview', icon: 'solar:user-id-bold' },
  { value: 'permissions', label: 'Permissions', icon: 'solar:shield-user-bold' },
  { value: 'performance', label: 'Performance', icon: 'solar:chart-2-bold' },
  { value: 'activity', label: 'Sessions & Activity', icon: 'solar:pulse-2-bold' },
  { value: 'audit', label: 'Audit Trail', icon: 'solar:clipboard-list-bold' },
];

const ACTION_LABEL = Object.fromEntries(PERMISSION_ACTIONS.map((action) => [action.value, action.label]));

// ----------------------------------------------------------------------
// Administrator detail page. Reads and writes the same mock store as the
// list page, so changes made in either place stay in step.
// ----------------------------------------------------------------------

const AdminUserDetailView = () => {
  const { id } = useParams();
  const currentAdmin = useCurrentAdmin();
  const tabs = useTabs('overview');

  const quickForm = useBoolean();
  const limitsDialog = useBoolean();
  const [confirm, setConfirm] = useState(null);

  const [admin, setAdmin] = useState(() => getAdminById(id));
  const [isLoading, setIsLoading] = useState(true);
  const [admins, setAdmins] = useState(getAdmins);
  const [roles] = useState(getRoles);
  const [approvals, setApprovals] = useState(getApprovals);
  const [auditEntries, setAuditEntries] = useState(getAuditTrail);
  const [activity, setActivity] = useState(getActivity);

  useEffect(() => {
    setIsLoading(true);
    setAdmin(getAdminById(id));
    setAdmins(getAdmins());

    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [id]);

  const roleById = useMemo(() => Object.fromEntries(roles.map((role) => [role.id, role])), [roles]);
  const role = admin ? roleById[admin.roleId] : null;

  const permissions = useMemo(() => getEffectivePermissions(role?.permissions, admin?.overrides), [role, admin]);

  const isSelf = admin?.id === currentAdmin?.id;
  const canManage = Boolean(admin) && !role?.isSystem && !isSelf;

  let blockedReason = null;
  if (role?.isSystem) blockedReason = 'The Super Admin role always has every permission, so it can’t be edited.';
  else if (isSelf) blockedReason = 'You can’t change your own permissions — ask another super admin.';

  const refresh = useCallback(() => {
    setAdmin(getAdminById(id));
    setAdmins(getAdmins());
    setApprovals(getApprovals());
    setAuditEntries(getAuditTrail());
    setActivity(getActivity());
  }, [id]);

  const apply = useCallback(
    (patch, entry) => {
      updateAdmin(id, patch);
      if (entry) recordAdminAction({ actor: currentAdmin, module: 'admin_users', subjectId: id, ...entry });
      refresh();
    },
    [id, currentAdmin, refresh]
  );

  const raiseApproval = useCallback(
    (fields) => {
      submitApproval({ maker: currentAdmin, ...fields });
      refresh();
    },
    [currentAdmin, refresh]
  );

  // ---------------- account actions ----------------

  const handleSaveUser = useCallback(
    ({ tempPassword, ...data }, { currentUser }) => {
      const { patch, severity, requests } = planAdminUpdate(currentUser, data);

      apply(patch, { action: 'Updated administrator', target: currentUser.name, severity });
      requests.forEach(raiseApproval);

      if (requests.length) toast.info('Saved — sensitive changes were sent to a second admin for approval');
      else toast.success(`${currentUser.name} updated`);
    },
    [apply, raiseApproval]
  );

  const handleToggleSuspend = useCallback(() => {
    if (admin.status === 'Suspended') {
      apply({ status: 'Active' }, { action: 'Reactivated administrator', target: admin.name, severity: 'High', activityType: 'security' });
      toast.success(`${admin.name} reactivated`);
      return;
    }

    setConfirm({
      title: `Suspend ${admin.name}?`,
      content: 'They are signed out of every session straight away and can’t sign in until reactivated.',
      actionLabel: 'Suspend',
      onConfirm: () => {
        apply({ status: 'Suspended', sessions: [] }, { action: 'Suspended administrator', target: admin.name, severity: 'Critical', activityType: 'security' });
        toast.success(`${admin.name} suspended`);
      },
    });
  }, [admin, apply]);

  const handleForceLogout = useCallback(() => {
    const count = admin.sessions?.length || 0;

    setConfirm({
      title: `Force logout ${admin.name}?`,
      content: `Ends ${count} active session${count === 1 ? '' : 's'}. Their account stays active, so they can sign in again.`,
      actionLabel: 'Force logout',
      onConfirm: () => {
        apply(
          { sessions: [] },
          { action: 'Force-logged out administrator', target: `${admin.name} · ${count} session${count === 1 ? '' : 's'}`, severity: 'High', activityType: 'security' }
        );
        toast.success(`${admin.name} signed out everywhere`);
      },
    });
  }, [admin, apply]);

  const handleEndSession = useCallback(
    (session) => {
      apply(
        { sessions: admin.sessions.filter((item) => item.id !== session.id) },
        { action: 'Ended session', target: `${admin.name} · ${session.device} (${session.location})`, severity: 'High', activityType: 'security' }
      );
      toast.success('Session ended');
    },
    [admin, apply]
  );

  const pendingRequests = useMemo(() => approvals.filter((request) => request.status === 'Pending' && request.effect?.adminId === id), [approvals, id]);

  const pendingDeactivation = pendingRequests.some((request) => request.type === 'Deactivation');

  const handleDeactivate = useCallback(() => {
    setConfirm({
      title: `Request deactivation of ${admin.name}?`,
      content: 'Deactivation needs a second administrator’s approval. The account stays as it is until then.',
      actionLabel: 'Send for approval',
      onConfirm: () => {
        raiseApproval({
          type: 'Deactivation',
          target: admin.name,
          reason: 'Requested from the administrator detail page.',
          effect: { adminId: admin.id, patch: { status: 'Inactive', sessions: [] } },
        });
        toast.info('Deactivation sent for approval');
      },
    });
  }, [admin, raiseApproval]);

  // ---------------- temporary access ----------------

  const handleExtendAccess = useCallback(
    (days) => {
      const from = admin.accessExpiresAt && dayjs(admin.accessExpiresAt).isAfter(dayjs()) ? dayjs(admin.accessExpiresAt) : dayjs();
      const next = from.add(days, 'day').endOf('day');

      apply({ accessExpiresAt: next.format() }, { action: 'Extended temporary access', target: `${admin.name} · until ${next.format('DD MMM YYYY')}`, severity: 'High' });
      toast.success(`Access extended by ${days} days`);
    },
    [admin, apply]
  );

  const handleMakeTemporary = useCallback(
    (days) => {
      const next = dayjs().add(days, 'day').endOf('day');

      apply({ accessExpiresAt: next.format() }, { action: 'Granted temporary access', target: `${admin.name} · ${days} days`, severity: 'High' });
      toast.success(`Access now expires on ${next.format('DD MMM YYYY')}`);
    },
    [admin, apply]
  );

  const handleMakePermanent = useCallback(() => {
    apply({ accessExpiresAt: null }, { action: 'Made access permanent', target: admin.name, severity: 'High' });
    toast.success('Access no longer expires');
  }, [admin, apply]);

  const handleEndAccessNow = useCallback(() => {
    setConfirm({
      title: `End ${admin.name}’s access now?`,
      content: 'Their temporary access expires immediately and every session is signed out.',
      actionLabel: 'End access',
      onConfirm: () => {
        apply(
          { accessExpiresAt: new Date().toISOString(), sessions: [] },
          { action: 'Ended temporary access', target: admin.name, severity: 'Critical', activityType: 'security' }
        );
        toast.success('Access ended');
      },
    });
  }, [admin, apply]);

  // ---------------- permissions ----------------

  const handleSaveLimits = useCallback(
    ({ refund, payout }) => {
      const current = admin.approvalLimits;
      const requested = { refund, payout };
      const applied = { refund: Math.min(refund, current.refund), payout: Math.min(payout, current.payout) };
      const isRaise = refund > current.refund || payout > current.payout;

      if (applied.refund !== current.refund || applied.payout !== current.payout) {
        apply({ approvalLimits: applied }, { action: 'Lowered approval limits', target: `${admin.name} · ${describeLimitChange(current, applied)}`, severity: 'High' });
      }

      if (isRaise) {
        raiseApproval({
          type: 'Limit change',
          target: `${admin.name} · ${describeLimitChange(current, requested)}`,
          reason: 'Requested from the administrator detail page.',
          effect: { adminId: admin.id, patch: { approvalLimits: requested } },
        });
        toast.info('Limit increase sent for approval');
      } else {
        toast.success('Approval limits updated');
      }
    },
    [admin, apply, raiseApproval]
  );

  const handleTogglePermission = useCallback(
    (module, action, granted) => {
      const key = permissionKey(module, action);
      const overrides = { ...(admin.overrides || {}) };

      // Matching the role again just drops the override
      if (granted === hasPermission(role?.permissions, module, action)) delete overrides[key];
      else overrides[key] = granted;

      const label = `${MODULE_LABEL[module]} › ${ACTION_LABEL[action]}`;

      apply({ overrides }, { action: granted ? 'Granted permission' : 'Revoked permission', target: `${admin.name} · ${label}`, severity: 'High' });
      toast.success(`${granted ? 'Granted' : 'Revoked'} ${label}`);
    },
    [admin, role, apply]
  );

  const handleClearOverride = useCallback(
    (key) => {
      const overrides = { ...(admin.overrides || {}) };
      delete overrides[key];

      const [module, action] = key.split('.');

      apply({ overrides }, { action: 'Reset permission to role default', target: `${admin.name} · ${MODULE_LABEL[module]} › ${ACTION_LABEL[action]}`, severity: 'Medium' });
      toast.success('Reset to the role default');
    },
    [admin, apply]
  );

  const handleResetOverrides = useCallback(() => {
    apply({ overrides: {} }, { action: 'Reset all permissions to role defaults', target: admin.name, severity: 'High' });
    toast.success('Custom permissions cleared');
  }, [admin, apply]);

  // ---------------- derived data ----------------

  const adminActivity = useMemo(() => activity.filter((event) => event.adminId === id), [activity, id]);

  const adminAudit = useMemo(() => auditEntries.filter((entry) => entry.actorId === id || entry.subjectId === id), [auditEntries, id]);

  const peers = useMemo(() => admins.filter((peer) => peer.department === admin?.department), [admins, admin]);

  const breadcrumbLinks = [
    { name: 'Dashboard', href: paths.superAdminDashboard.root },
    { name: 'Admins & Roles', href: paths.superAdminDashboard.adminUsers },
    { name: admin?.name ?? 'Not found' },
  ];

  if (isLoading) {
    return (
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, minHeight: '70vh', display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="Administrator Details" links={breadcrumbLinks} sx={{ mb: { xs: 3, md: 5 } }} />
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <LinearProgress sx={{ width: { xs: '100%', sm: 360 } }} />
        </Box>
      </Box>
    );
  }

  if (!admin) {
    return (
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3 }}>
        <CustomBreadcrumbs heading="Administrator Details" links={breadcrumbLinks} sx={{ mb: { xs: 3, md: 5 } }} />

        <EmptyContent filled title="Administrator not found" sx={{ py: 10 }} />
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="Administrator Details" links={breadcrumbLinks} sx={{ mb: { xs: 3, md: 5 } }} />

        <AdminDetailHeader
          admin={admin}
          role={role}
          isSelf={isSelf}
          pendingDeactivation={pendingDeactivation}
          onEdit={quickForm.onTrue}
          onToggleSuspend={handleToggleSuspend}
          onForceLogout={handleForceLogout}
          onDeactivate={handleDeactivate}
        />

        <Card sx={{ mb: 3 }}>
          <CustomTabs value={tabs.value} onChange={tabs.onChange} sx={{ px: 2.5, overflowX: 'auto' }}>
            {TABS.map((tab) => (
              <Tab key={tab.value} value={tab.value} icon={<Iconify icon={tab.icon} width={20} />} iconPosition="start" label={tab.label} />
            ))}
          </CustomTabs>
        </Card>

        {tabs.value === 'overview' && (
          <AdminOverviewTab
            admin={admin}
            role={role}
            permissions={permissions}
            pendingRequests={pendingRequests}
            activity={adminActivity}
            canManage={canManage}
            onEditLimits={limitsDialog.onTrue}
            onExtendAccess={handleExtendAccess}
            onMakePermanent={handleMakePermanent}
            onEndAccessNow={handleEndAccessNow}
            onMakeTemporary={handleMakeTemporary}
          />
        )}

        {tabs.value === 'permissions' && (
          <AdminPermissionsTab
            admin={admin}
            role={role}
            permissions={permissions}
            canManage={canManage}
            blockedReason={blockedReason}
            onToggle={handleTogglePermission}
            onClearOverride={handleClearOverride}
            onResetOverrides={handleResetOverrides}
          />
        )}

        {tabs.value === 'performance' && <AdminPerformanceTab admin={admin} peers={peers} roleById={roleById} />}

        {tabs.value === 'activity' && (
          <AdminActivityTab admin={admin} activity={adminActivity} canManage={canManage} onEndSession={handleEndSession} onForceLogout={handleForceLogout} />
        )}

        {tabs.value === 'audit' && (
          <AdminAuditTrailTab
            entries={adminAudit}
            admins={admins}
            roles={roles}
            hideAdminFilter
            title={`Audit trail — ${admin.name}`}
            subheader="Actions taken by this administrator, and changes made to their account"
            exportFileName={`audit-${admin.id}`}
          />
        )}
      </Box>

      <AdminUserQuickForm
        currentUser={admin}
        open={quickForm.value}
        onClose={quickForm.onFalse}
        onSave={handleSaveUser}
        roles={roles}
        existingEmails={admins.map((item) => item.email)}
      />

      <AdminLimitsDialog open={limitsDialog.value} admin={admin} onClose={limitsDialog.onFalse} onSave={handleSaveLimits} />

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
};

export default AdminUserDetailView;
