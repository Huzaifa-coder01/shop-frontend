import PropTypes from 'prop-types';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { fDisplayDate, fDisplayDateTime, fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { ACTIVITY_TYPE_ICON, DEPARTMENT_MAP, formatLimit, hasPermission, isAccessExpired } from '../../admin-users-view/admin-users-config';

// ----------------------------------------------------------------------

function Row({ icon, label, value }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary', typography: 'body2', minWidth: 0 }}>
        {icon && <Iconify icon={icon} width={18} />}
        <span>{label}</span>
      </Stack>

      <Box sx={{ typography: 'subtitle2', textAlign: 'right', minWidth: 0 }}>{value}</Box>
    </Stack>
  );
}

Row.propTypes = { icon: PropTypes.string, label: PropTypes.string, value: PropTypes.node };

// ----------------------------------------------------------------------

function LimitRow({ label, icon, amount, canApprove }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Iconify icon={icon} width={20} sx={{ color: 'text.secondary' }} />

        <Box>
          <Box sx={{ typography: 'body2' }}>{label}</Box>
          <Box sx={{ typography: 'caption', color: 'text.disabled' }}>per transaction</Box>
        </Box>
      </Stack>

      <Stack alignItems="flex-end">
        <Box sx={{ typography: 'subtitle1' }}>{formatLimit(amount)}</Box>

        {amount > 0 && !canApprove && (
          <Box sx={{ typography: 'caption', color: 'warning.main' }}>No Approve permission</Box>
        )}
      </Stack>
    </Stack>
  );
}

LimitRow.propTypes = { label: PropTypes.string, icon: PropTypes.string, amount: PropTypes.number, canApprove: PropTypes.bool };

// ----------------------------------------------------------------------

export function AdminOverviewTab({
  admin,
  role,
  permissions,
  pendingRequests,
  activity,
  canManage,
  onEditLimits,
  onExtendAccess,
  onMakePermanent,
  onEndAccessNow,
  onMakeTemporary,
}) {
  const department = DEPARTMENT_MAP[admin.department];
  const expired = isAccessExpired(admin);
  const recentActivity = activity.slice(0, 6);

  const pendingLimit = pendingRequests.find((request) => request.type === 'Limit change');

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={5}>
        <Stack spacing={3}>
          <Card>
            <CardHeader title="Administrator" subheader="Account details" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row icon="solar:user-bold" label="Full name" value={admin.name} />
              <Row icon="solar:letter-bold" label="Email" value={admin.email} />
              <Row icon="solar:phone-bold" label="Phone" value={admin.phone || 'N/A'} />
              <Row icon="solar:buildings-2-bold" label="Department" value={<Label variant="soft" color={department?.color || 'default'}>{department?.label}</Label>} />
              <Row icon="solar:shield-user-bold" label="Role" value={role?.name || '—'} />
              <Row icon="solar:lock-bold" label="Two-factor" value={<Label variant="soft" color={admin.twoFactor ? 'success' : 'warning'}>{admin.twoFactor ? 'Enabled' : 'Disabled'}</Label>} />
              <Row icon="solar:calendar-bold" label="Created" value={fDisplayDateTime(admin.createdAt)} />
            </Stack>
          </Card>

          <Card>
            <CardHeader title="Temporary access" subheader="Access can expire on its own" />

            <Stack spacing={2} sx={{ p: 3 }}>
              {!admin.accessExpiresAt && (
                <>
                  <Alert severity="success" icon={<Iconify icon="solar:infinity-bold" />}>
                    Permanent access — this account does not expire.
                  </Alert>

                  {canManage && (
                    <Button variant="outlined" color="inherit" startIcon={<Iconify icon="solar:clock-circle-bold" width={18} />} onClick={() => onMakeTemporary(7)}>
                      Make temporary (7 days)
                    </Button>
                  )}
                </>
              )}

              {admin.accessExpiresAt && (
                <>
                  <Alert severity={expired ? 'warning' : 'info'}>
                    {expired
                      ? `Access expired ${fToNow(admin.accessExpiresAt)} ago and sessions were ended automatically.`
                      : `Access ends in ${fToNow(admin.accessExpiresAt)}, on ${fDisplayDate(admin.accessExpiresAt)}.`}
                  </Alert>

                  {canManage && (
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:calendar-add-bold" width={16} />} onClick={() => onExtendAccess(7)}>
                        Extend 7 days
                      </Button>

                      <Button size="small" variant="outlined" color="success" startIcon={<Iconify icon="solar:infinity-bold" width={16} />} onClick={onMakePermanent}>
                        Make permanent
                      </Button>

                      {!expired && (
                        <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:close-circle-bold" width={16} />} onClick={onEndAccessNow}>
                          End now
                        </Button>
                      )}
                    </Stack>
                  )}
                </>
              )}
            </Stack>
          </Card>
        </Stack>
      </Grid>

      <Grid xs={12} md={7}>
        <Stack spacing={3}>
          <Card>
            <CardHeader
              title="Approval limits"
              subheader="How much this admin can sign off alone"
              action={
                canManage && (
                  <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:tuning-2-bold" width={16} />} onClick={onEditLimits}>
                    Change
                  </Button>
                )
              }
            />

            <Stack spacing={2.5} sx={{ p: 3 }}>
              <LimitRow label="Refunds" icon="solar:restart-bold" amount={admin.approvalLimits?.refund} canApprove={hasPermission(permissions, 'refunds', 'approve')} />

              <LimitRow label="Payouts" icon="solar:hand-money-bold" amount={admin.approvalLimits?.payout} canApprove={hasPermission(permissions, 'payouts', 'approve')} />

              {pendingLimit && <Alert severity="warning">A limit change is waiting for approval: {pendingLimit.target}</Alert>}

              <Box sx={{ typography: 'caption', color: 'text.secondary' }}>Anything above these amounts goes to a second administrator through maker–checker.</Box>
            </Stack>
          </Card>

          <Card>
            <CardHeader title="Recent activity" subheader="What this admin has been doing" />

            <Stack spacing={2} sx={{ p: 3 }}>
              {recentActivity.length === 0 ? (
                <Box sx={{ py: 4, textAlign: 'center', color: 'text.disabled', typography: 'body2' }}>No recent activity</Box>
              ) : (
                recentActivity.map((event) => (
                  <Stack key={event.id} direction="row" spacing={2} alignItems="flex-start">
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        flexShrink: 0,
                        display: 'flex',
                        borderRadius: '50%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'primary.lighter',
                        color: 'primary.main',
                      }}
                    >
                      <Iconify icon={ACTIVITY_TYPE_ICON[event.type] || 'solar:bolt-bold'} width={18} />
                    </Box>

                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      <Box sx={{ typography: 'body2' }}>{event.message}</Box>
                      <Box sx={{ typography: 'caption', color: 'text.disabled', mt: 0.25 }}>{fToNow(event.timestamp)} ago</Box>
                    </Box>
                  </Stack>
                ))
              )}
            </Stack>
          </Card>
        </Stack>
      </Grid>
    </Grid>
  );
}

AdminOverviewTab.propTypes = {
  admin: PropTypes.object.isRequired,
  role: PropTypes.object,
  permissions: PropTypes.object,
  pendingRequests: PropTypes.array,
  activity: PropTypes.array,
  canManage: PropTypes.bool,
  onEditLimits: PropTypes.func.isRequired,
  onExtendAccess: PropTypes.func.isRequired,
  onMakePermanent: PropTypes.func.isRequired,
  onEndAccessNow: PropTypes.func.isRequired,
  onMakeTemporary: PropTypes.func.isRequired,
};
