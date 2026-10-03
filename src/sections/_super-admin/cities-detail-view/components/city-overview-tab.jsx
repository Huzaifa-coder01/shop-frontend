import PropTypes from 'prop-types';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { fDisplayDate } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { ZONE_TYPES, fPct, fUsd, getDriverCoverage, getZoneCounts, trend } from '../../cities-view/cities-config';
import { ZoneMap } from '../../cities-view/components/zone-map';
import { getReadiness } from '../../cities-view/mocks/mock-cities';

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

export function CityOverviewTab({ city, country, onOpenChecklist, onOpenZones }) {
  const readiness = getReadiness(city);
  const counts = getZoneCounts(city);
  const outstanding = (city.checklist ?? []).filter((item) => !item.done);
  const performance = city.performance ?? {};

  return (
    <Grid container spacing={3}>
      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{
            title: 'GMV',
            percent: trend(performance.gmv ?? 0, city.previousPerformance?.gmv),
            total: performance.gmv ?? 0,
            format: 'currency',
            icon: 'solar:wallet-money-bold',
            color: 'success',
          }}
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{
            title: 'Bookings',
            percent: trend(performance.bookings ?? 0, city.previousPerformance?.bookings),
            total: performance.bookings ?? 0,
            icon: 'solar:calendar-mark-bold',
            color: 'primary',
          }}
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{
            title: 'Active drivers',
            percent: trend(performance.activeDrivers ?? 0, city.previousPerformance?.activeDrivers),
            total: performance.activeDrivers ?? 0,
            icon: 'solar:bus-bold',
            color: 'info',
          }}
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{
            title: 'Active listings',
            percent: trend(performance.activeListings ?? 0, city.previousPerformance?.activeListings),
            total: performance.activeListings ?? 0,
            icon: 'solar:home-2-bold',
            color: 'warning',
          }}
        />
      </Grid>

      <Grid xs={12} md={5}>
        <Stack spacing={3}>
          <Card>
            <CardHeader title="City" subheader="Where and how this city operates" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row icon="solar:city-bold" label="City" value={city.name} />
              <Row icon="solar:global-bold" label="Country" value={country?.name ?? '—'} />
              <Row icon="solar:map-point-bold" label="Region" value={city.region || '—'} />
              <Row icon="solar:clock-circle-bold" label="Timezone" value={city.timezone} />
              <Row
                icon="solar:streets-map-point-bold"
                label="Coordinates"
                value={city.coordinates?.lat ? `${city.coordinates.lat.toFixed(3)}, ${city.coordinates.lng.toFixed(3)}` : '—'}
              />
              <Row icon="solar:calendar-bold" label="Launched" value={city.launchedAt ? fDisplayDate(city.launchedAt) : 'Not launched'} />
              <Row icon="solar:tag-price-bold" label="Attach rate" value={fPct(performance.attachRate)} />
            </Stack>
          </Card>

          <Card>
            <CardHeader
              title="Launch readiness"
              subheader={`${readiness}% of the checklist complete`}
              action={
                <Button size="small" variant="outlined" color="inherit" onClick={onOpenChecklist}>
                  Open checklist
                </Button>
              }
            />

            <Stack spacing={2} sx={{ p: 3 }}>
              <LinearProgress variant="determinate" value={readiness} color={readiness === 100 ? 'success' : 'warning'} sx={{ height: 8, borderRadius: 1 }} />

              {outstanding.length === 0 ? (
                <Alert severity="success">Everything on the checklist is done.</Alert>
              ) : (
                <Box>
                  <Box sx={{ typography: 'subtitle2', mb: 1 }}>Still outstanding</Box>

                  <Stack spacing={1}>
                    {outstanding.slice(0, 4).map((item) => (
                      <Stack key={item.id} direction="row" spacing={1} alignItems="center" sx={{ typography: 'body2', color: 'text.secondary' }}>
                        <Iconify icon="solar:clock-circle-bold" width={16} sx={{ color: 'warning.main' }} />
                        <span>{item.label}</span>
                      </Stack>
                    ))}

                    {outstanding.length > 4 && <Box sx={{ typography: 'caption', color: 'text.disabled' }}>+{outstanding.length - 4} more</Box>}
                  </Stack>
                </Box>
              )}
            </Stack>
          </Card>
        </Stack>
      </Grid>

      <Grid xs={12} md={7}>
        <Card sx={{ height: 1 }}>
          <CardHeader
            title="Operating area"
            subheader={`${getDriverCoverage(city)}% driver coverage across service areas`}
            action={
              <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:map-point-bold" width={16} />} onClick={onOpenZones}>
                Manage zones
              </Button>
            }
          />

          <Box sx={{ p: 3 }}>
            <ZoneMap zones={city.zones ?? []} height={360} />

            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap sx={{ mt: 2.5 }}>
              {ZONE_TYPES.map((type) => (
                <Label key={type.value} variant="soft" color={type.color} startIcon={<Iconify icon={type.icon} />}>
                  {counts[type.value]} {type.short.toLowerCase()}
                </Label>
              ))}
            </Stack>
          </Box>
        </Card>
      </Grid>
    </Grid>
  );
}

CityOverviewTab.propTypes = {
  city: PropTypes.object.isRequired,
  country: PropTypes.object,
  onOpenChecklist: PropTypes.func.isRequired,
  onOpenZones: PropTypes.func.isRequired,
};
