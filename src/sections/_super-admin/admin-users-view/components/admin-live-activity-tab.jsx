import PropTypes from 'prop-types';
import { useEffect, useMemo, useState } from 'react';

import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { fToNow } from 'src/utils/format-time';

import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { ACTIVITY_TYPE_ICON, DEPARTMENT_MAP, getEffectiveStatus, trend } from '../admin-users-config';
import { LIVE_ACTIVITY_POOL, getActivity, pushActivity, ADMINS_PREVIOUS_PERIOD } from '../mocks/mock-data';

// ----------------------------------------------------------------------

const LIVE_INTERVAL_MS = 6000;
const ONE_HOUR_MS = 60 * 60 * 1000;

const PULSE_SX = {
  width: 8,
  height: 8,
  borderRadius: '50%',
  bgcolor: 'success.main',
  animation: 'livePulse 1.6s ease-in-out infinite',
  '@keyframes livePulse': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.25 },
  },
};

export const isOnline = (admin) => admin.sessions?.length > 0 && getEffectiveStatus(admin) === 'Active';

// ----------------------------------------------------------------------

export function AdminLiveActivityTab({ admins, roles, currentAdmin, onForceLogout }) {
  const [feed, setFeed] = useState(getActivity);
  const [paused, setPaused] = useState(false);
  const [, setTick] = useState(0);

  const adminById = useMemo(() => Object.fromEntries(admins.map((admin) => [admin.id, admin])), [admins]);
  const roleById = useMemo(() => Object.fromEntries(roles.map((role) => [role.id, role])), [roles]);

  const onlineAdmins = useMemo(() => admins.filter(isOnline).sort((a, b) => new Date(b.lastActiveAt) - new Date(a.lastActiveAt)), [admins]);

  // Simulated stream — a new event from someone who is signed in, every few seconds
  useEffect(() => {
    if (paused) return undefined;

    const timer = setInterval(() => {
      const eligible = LIVE_ACTIVITY_POOL.filter((event) => adminById[event.adminId] && isOnline(adminById[event.adminId]));
      if (!eligible.length) return;

      const pick = eligible[Math.floor(Math.random() * eligible.length)];
      pushActivity({ ...pick, id: `ACT-LIVE-${Date.now()}`, timestamp: new Date().toISOString() });
      setFeed(getActivity());
    }, LIVE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [paused, adminById]);

  // Keeps the "x minutes ago" labels honest while paused
  useEffect(() => {
    const timer = setInterval(() => setTick((value) => value + 1), 30000);
    return () => clearInterval(timer);
  }, []);

  const sessionCount = onlineAdmins.reduce((sum, admin) => sum + admin.sessions.length, 0);

  const lastHourCount = feed.filter((event) => Date.now() - new Date(event.timestamp).getTime() < ONE_HOUR_MS).length;

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={4}>
        <AppKpiCard item={{ title: 'Online Now', percent: trend(onlineAdmins.length, ADMINS_PREVIOUS_PERIOD.onlineNow), total: onlineAdmins.length, icon: 'solar:users-group-rounded-bold', color: 'success' }} />
      </Grid>

      <Grid xs={12} md={4}>
        <AppKpiCard item={{ title: 'Active Sessions', percent: trend(sessionCount, ADMINS_PREVIOUS_PERIOD.activeSessions), total: sessionCount, icon: 'solar:monitor-smartphone-bold', color: 'info' }} />
      </Grid>

      <Grid xs={12} md={4}>
        <AppKpiCard item={{ title: 'Events in the last hour', percent: trend(lastHourCount, ADMINS_PREVIOUS_PERIOD.eventsLastHour), total: lastHourCount, icon: 'solar:pulse-2-bold', color: 'warning' }} />
      </Grid>

      <Grid xs={12} md={5}>
        <Card sx={{ height: 1 }}>
          <CardHeader title="Online Now" subheader="Signed-in administrators and their sessions" />

          {onlineAdmins.length === 0 ? (
            <EmptyContent title="Nobody is signed in" sx={{ py: 8 }} />
          ) : (
            <Scrollbar sx={{ maxHeight: 520 }}>
              <Stack spacing={2} sx={{ p: 3 }}>
                {onlineAdmins.map((admin) => {
                  const [latest] = admin.sessions;
                  const isSelf = admin.id === currentAdmin?.id;

                  return (
                    <Stack key={admin.id} direction="row" spacing={1.5} alignItems="center">
                      <Badge
                        overlap="circular"
                        variant="dot"
                        color="success"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        sx={{ '& .MuiBadge-dot': { width: 10, height: 10, borderRadius: '50%', border: (theme) => `2px solid ${theme.vars.palette.background.paper}` } }}
                      >
                        <Avatar sx={{ width: 40, height: 40 }}>{admin.name.charAt(0)}</Avatar>
                      </Badge>

                      <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                        <Typography variant="subtitle2" noWrap>
                          {admin.name}
                          {isSelf && ' (you)'}
                        </Typography>

                        <Typography variant="caption" component="div" color="text.secondary" noWrap>
                          {roleById[admin.roleId]?.name} · {latest.device} · {latest.location}
                        </Typography>
                      </Box>

                      {admin.sessions.length > 1 && (
                        <Label variant="soft" color="info">
                          {admin.sessions.length} sessions
                        </Label>
                      )}

                      {!isSelf && (
                        <Tooltip title="Force logout" arrow>
                          <IconButton color="error" onClick={() => onForceLogout(admin)}>
                            <Iconify icon="solar:logout-2-bold" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Stack>
                  );
                })}
              </Stack>
            </Scrollbar>
          )}
        </Card>
      </Grid>

      <Grid xs={12} md={7}>
        <Card sx={{ height: 1 }}>
          <CardHeader
            title={
              <Stack direction="row" spacing={1} alignItems="center">
                <span>Live Feed</span>

                <Label variant="soft" color={paused ? 'default' : 'success'} startIcon={paused ? null : <Box sx={PULSE_SX} />}>
                  {paused ? 'Paused' : 'Live'}
                </Label>
              </Stack>
            }
            subheader="What administrators are doing right now"
            action={
              <Button
                size="small"
                color="inherit"
                variant="outlined"
                startIcon={<Iconify icon={paused ? 'solar:play-bold' : 'solar:pause-bold'} width={16} />}
                onClick={() => setPaused((value) => !value)}
              >
                {paused ? 'Resume' : 'Pause'}
              </Button>
            }
          />

          <Scrollbar sx={{ maxHeight: 520 }}>
            <Stack divider={<Box sx={{ borderBottom: (theme) => `dashed 1px ${theme.vars.palette.divider}` }} />}>
              {feed.map((event) => {
                const admin = adminById[event.adminId];
                const department = DEPARTMENT_MAP[admin?.department];

                return (
                  <Stack key={event.id} direction="row" spacing={2} sx={{ px: 3, py: 1.5 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        flexShrink: 0,
                        display: 'flex',
                        borderRadius: '50%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: event.type === 'security' ? 'error.main' : 'primary.main',
                        bgcolor: event.type === 'security' ? 'error.lighter' : 'primary.lighter',
                      }}
                    >
                      <Iconify icon={ACTIVITY_TYPE_ICON[event.type] || 'solar:bolt-bold'} width={18} />
                    </Box>

                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      <Box sx={{ typography: 'body2' }}>
                        <Box component="span" sx={{ fontWeight: 'fontWeightSemiBold' }}>
                          {admin?.name || event.adminId}
                        </Box>{' '}
                        {event.message}
                      </Box>

                      <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                        {fToNow(event.timestamp)} ago{department ? ` · ${department.label}` : ''}
                      </Box>
                    </Box>
                  </Stack>
                );
              })}
            </Stack>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}

AdminLiveActivityTab.propTypes = {
  admins: PropTypes.array.isRequired,
  roles: PropTypes.array.isRequired,
  currentAdmin: PropTypes.object,
  onForceLogout: PropTypes.func.isRequired,
};
