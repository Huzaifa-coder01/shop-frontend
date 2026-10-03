import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { fDateTime, fToNow } from 'src/utils/format-time';

import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { CRASH_FREE_FLOOR, RELEASE_CHANNEL_COLOR, fPct, TABLE_MAX_HEIGHT } from '../system-health-config';
import { RELEASES } from '../mocks/mock-system-health';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'app', label: 'App', minWidth: 220 },
  { id: 'version', label: 'Version', minWidth: 120 },
  { id: 'channel', label: 'Channel', minWidth: 130 },
  { id: 'released', label: 'Released', minWidth: 140 },
  { id: 'adoption', label: 'Adoption', align: 'right', minWidth: 190 },
  { id: 'crashFree', label: 'Crash free', align: 'right', minWidth: 120 },
  { id: 'minSupported', label: 'Min supported', minWidth: 130 },
  { id: 'notes', label: 'Notes', minWidth: 320 },
];

// ----------------------------------------------------------------------

export function ReleasesSection() {
  const summary = useMemo(() => {
    const production = RELEASES.filter((release) => release.channel === 'Production');
    const beta = RELEASES.filter((release) => release.channel === 'Beta');
    const unstable = production.filter((release) => release.crashFreePct < CRASH_FREE_FLOOR);
    const apps = new Set(RELEASES.map((release) => release.app));

    return { apps: apps.size, production: production.length, beta: beta.length, unstable: unstable.length };
  }, []);

  // Newest first, so the current shipping version of each app reads at the top
  const ordered = useMemo(() => [...RELEASES].sort((a, b) => new Date(b.releasedAt) - new Date(a.releasedAt)), []);

  // What each app is currently shipping in production
  const currentByApp = useMemo(() => {
    const map = new Map();

    ordered.forEach((release) => {
      if (release.channel === 'Production' && !map.has(release.app)) map.set(release.app, release);
    });

    return [...map.values()];
  }, [ordered]);

  return (
    <Grid container spacing={3}>
      {currentByApp.map((release) => (
        <Grid key={release.id} xs={12} sm={6} md={4}>
          <Card sx={{ p: 2.5, height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle2" noWrap>
                  {release.app}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  shipped {fToNow(release.releasedAt)}
                </Typography>
              </Box>

              <Label variant="soft" color={RELEASE_CHANNEL_COLOR[release.channel]}>
                v{release.version}
              </Label>
            </Stack>

            <Box sx={{ mt: 2 }}>
              <Stack direction="row" justifyContent="space-between" sx={{ typography: 'caption', color: 'text.secondary', mb: 0.5 }}>
                <span>Adoption</span>
                <span>{fPct(release.adoptionPct)}</span>
              </Stack>

              <LinearProgress variant="determinate" value={release.adoptionPct} color={release.adoptionPct >= 70 ? 'success' : 'info'} sx={{ height: 6, borderRadius: 1 }} />
            </Box>

            <Typography variant="caption" sx={{ display: 'block', mt: 1.5 }} color={release.crashFreePct < CRASH_FREE_FLOOR ? 'error.main' : 'text.secondary'}>
              {fPct(release.crashFreePct)} crash free · minimum supported v{release.minSupported}
            </Typography>
          </Card>
        </Grid>
      ))}

      <Grid xs={12}>
        <Card>
          <CardHeader title="Release history" subheader="Every version across the customer, owner, driver, admin and API surfaces" />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1380 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {ordered.map((release) => (
                  <TableRow key={release.id} hover>
                    <TableCell>
                      <Typography variant="subtitle2">{release.app}</Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        v{release.version}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Label variant="soft" color={RELEASE_CHANNEL_COLOR[release.channel]}>
                        {release.channel}
                      </Label>
                    </TableCell>

                    <TableCell>
                      <Tooltip title={fDateTime(release.releasedAt)}>
                        <Typography variant="body2">{fToNow(release.releasedAt)}</Typography>
                      </Tooltip>
                    </TableCell>

                    <TableCell align="right" sx={{ minWidth: 190 }}>
                      <Typography variant="body2">{fPct(release.adoptionPct)}</Typography>

                      <LinearProgress
                        variant="determinate"
                        value={release.adoptionPct}
                        color={release.channel === 'Rollback' ? 'error' : release.adoptionPct >= 70 ? 'success' : 'info'}
                        sx={{ height: 6, borderRadius: 1, mt: 0.5 }}
                      />
                    </TableCell>

                    <TableCell align="right">
                      <Typography variant="body2" color={release.crashFreePct < CRASH_FREE_FLOOR ? 'error.main' : 'success.main'}>
                        {fPct(release.crashFreePct)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                        v{release.minSupported}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {release.notes}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}
