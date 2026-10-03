import PropTypes from 'prop-types';
import { useMemo } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Checkbox from '@mui/material/Checkbox';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { varAlpha } from 'src/theme/styles';
import { fDisplayDate } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { getEffectiveCityStatus } from '../../cities-view/cities-config';
import { getReadiness } from '../../cities-view/mocks/mock-cities';

// ----------------------------------------------------------------------

export function CityChecklistTab({ city, country, canManage, onToggleItem, onLaunch }) {
  const items = city.checklist ?? [];
  const readiness = getReadiness(city);
  const status = getEffectiveCityStatus(city, country);

  const groups = useMemo(() => {
    const map = new Map();

    items.forEach((item) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push(item);
    });

    return Array.from(map, ([name, groupItems]) => ({ name, items: groupItems }));
  }, [items]);

  const doneCount = items.filter((item) => item.done).length;
  const isReady = readiness === 100;
  const countryBlocked = country && country.status !== 'Live';

  return (
    <Grid container spacing={3}>
      <Grid xs={12}>
        <Card>
          <CardHeader
            title="Launch readiness"
            subheader={`${doneCount} of ${items.length} items complete`}
            action={
              status !== 'Live' &&
              canManage && (
                <Button variant="contained" color="success" startIcon={<Iconify icon="solar:rocket-bold" width={18} />} disabled={countryBlocked} onClick={onLaunch}>
                  Launch city
                </Button>
              )
            }
          />

          <Stack spacing={2} sx={{ p: 3 }}>
            <LinearProgress variant="determinate" value={readiness} color={isReady ? 'success' : 'warning'} sx={{ height: 10, borderRadius: 1 }} />

            {status === 'Live' && <Alert severity="success">This city is live.</Alert>}

            {status !== 'Live' && isReady && !countryBlocked && <Alert severity="success">Everything is done — this city is ready to launch.</Alert>}

            {status !== 'Live' && !isReady && (
              <Alert severity="warning">{items.length - doneCount} item(s) still outstanding. You can still launch early, but the gaps are worth closing first.</Alert>
            )}

            {countryBlocked && (
              <Alert severity="info">
                {country.name} is {country.status.toLowerCase()} — launch the country before this city.
              </Alert>
            )}
          </Stack>
        </Card>
      </Grid>

      {groups.map((group) => {
        const groupDone = group.items.filter((item) => item.done).length;
        const groupComplete = groupDone === group.items.length;

        return (
          <Grid key={group.name} xs={12} md={6}>
            <Card sx={{ height: 1 }}>
              <CardHeader
                title={group.name}
                subheader={`${groupDone} of ${group.items.length} complete`}
                action={
                  <Label variant="soft" color={groupComplete ? 'success' : 'warning'}>
                    {groupComplete ? 'Done' : 'In progress'}
                  </Label>
                }
              />

              <Stack spacing={1} sx={{ p: 3 }}>
                {group.items.map((item) => (
                  <Stack
                    key={item.id}
                    direction="row"
                    spacing={1.5}
                    alignItems="center"
                    sx={{
                      p: 1,
                      borderRadius: 1.5,
                      bgcolor: (theme) => (item.done ? varAlpha(theme.vars.palette.success.mainChannel, 0.08) : 'transparent'),
                    }}
                  >
                    <Checkbox checked={item.done} disabled={!canManage} onChange={() => onToggleItem(item)} />

                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Box sx={{ typography: 'body2', textDecoration: item.done ? 'line-through' : 'none', color: item.done ? 'text.secondary' : 'text.primary' }}>
                        {item.label}
                      </Box>

                      <Box sx={{ typography: 'caption', color: 'text.disabled' }}>
                        {item.owner}
                        {item.done && item.completedAt ? ` · done ${fDisplayDate(item.completedAt)}` : ''}
                      </Box>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

CityChecklistTab.propTypes = {
  city: PropTypes.object.isRequired,
  country: PropTypes.object,
  canManage: PropTypes.bool,
  onToggleItem: PropTypes.func.isRequired,
  onLaunch: PropTypes.func.isRequired,
};
