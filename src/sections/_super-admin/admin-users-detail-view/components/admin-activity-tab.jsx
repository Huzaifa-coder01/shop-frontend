import PropTypes from 'prop-types';
import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { fToNow } from 'src/utils/format-time';

import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';

import { AppRecentActivity } from 'src/sections/overview/app/app-recent-activity';

import { ACTIVITY_TYPE_ICON } from '../../admin-users-view/admin-users-config';

// ----------------------------------------------------------------------

export function AdminActivityTab({ admin, activity, canManage, onEndSession, onForceLogout }) {
  const sessions = admin.sessions || [];

  const feed = useMemo(
    () => activity.map((event) => ({ _id: event.id, icon: ACTIVITY_TYPE_ICON[event.type] || 'solar:bolt-bold', message: event.message, timestamp: event.timestamp })),
    [activity]
  );

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={5}>
        <Card sx={{ height: 1 }}>
          <CardHeader
            title="Active sessions"
            subheader={sessions.length ? `${sessions.length} device${sessions.length === 1 ? '' : 's'} signed in` : 'Not signed in anywhere'}
            action={
              canManage &&
              sessions.length > 0 && (
                <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:logout-2-bold" width={16} />} onClick={onForceLogout}>
                  Sign out everywhere
                </Button>
              )
            }
          />

          {sessions.length === 0 ? (
            <EmptyContent title="No active sessions" sx={{ py: 8 }} />
          ) : (
            <Stack spacing={2} sx={{ p: 3 }}>
              {sessions.map((session) => (
                <Stack key={session.id} direction="row" spacing={1.5} alignItems="center">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      flexShrink: 0,
                      display: 'flex',
                      borderRadius: 1.2,
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'primary.lighter',
                      color: 'primary.main',
                    }}
                  >
                    <Iconify icon="solar:monitor-smartphone-bold" width={20} />
                  </Box>

                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Box sx={{ typography: 'subtitle2' }}>
                      {session.device} · {session.browser}
                    </Box>

                    <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                      {session.location} · {session.ip}
                    </Box>

                    <Box sx={{ typography: 'caption', color: 'text.disabled' }}>
                      Started {fToNow(session.startedAt)} ago · last seen {fToNow(session.lastSeenAt)} ago
                    </Box>
                  </Box>

                  {canManage && (
                    <Button size="small" color="error" onClick={() => onEndSession(session)}>
                      End
                    </Button>
                  )}
                </Stack>
              ))}
            </Stack>
          )}
        </Card>
      </Grid>

      <Grid xs={12} md={7}>
        {feed.length === 0 ? (
          <Card sx={{ height: 1 }}>
            <CardHeader title="Activity" />
            <EmptyContent title="No activity recorded" sx={{ py: 8 }} />
          </Card>
        ) : (
          <AppRecentActivity title="Activity" subheader="Most recent first" list={feed} />
        )}
      </Grid>
    </Grid>
  );
}

AdminActivityTab.propTypes = {
  admin: PropTypes.object.isRequired,
  activity: PropTypes.array.isRequired,
  canManage: PropTypes.bool,
  onEndSession: PropTypes.func.isRequired,
  onForceLogout: PropTypes.func.isRequired,
};
