import PropTypes from 'prop-types';
import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { STATUS_COLOR, getDriverCoverage, getZoneCounts, trend } from '../cities-config';
import { CITIES_PREVIOUS_PERIOD } from '../mocks/mock-cities';

// ----------------------------------------------------------------------

const GRID_BACKGROUND = `
  linear-gradient(rgba(145,158,171,0.15) 1px, transparent 1px),
  linear-gradient(90deg, rgba(145,158,171,0.15) 1px, transparent 1px)
`;

const PADDING = 10;

// Spreads the cities across the canvas by their coordinates — a schematic
// projection, not a real basemap (the project has no Mapbox token).
function project(cities) {
  const points = cities.filter((city) => city.coordinates?.lat && city.coordinates?.lng);
  if (!points.length) return [];

  const lats = points.map((city) => city.coordinates.lat);
  const lngs = points.map((city) => city.coordinates.lng);

  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const spanLat = maxLat - minLat || 1;
  const spanLng = maxLng - minLng || 1;
  const usable = 100 - PADDING * 2;

  return points.map((city) => ({
    city,
    x: PADDING + ((city.coordinates.lng - minLng) / spanLng) * usable,
    // latitude grows north, screen y grows down
    y: PADDING + ((maxLat - city.coordinates.lat) / spanLat) * usable,
  }));
}

// ----------------------------------------------------------------------

export function CitiesCoverageMapTab({ cities, countryById, onSelectCity }) {
  const placed = useMemo(() => project(cities), [cities]);

  const totals = useMemo(
    () =>
      cities.reduce(
        (acc, city) => {
          const counts = getZoneCounts(city);
          acc.operating += counts.operating;
          acc.service += counts.service;
          acc.restricted += counts.restricted;
          if (city.status === 'Live') acc.live += 1;
          return acc;
        },
        { operating: 0, service: 0, restricted: 0, live: 0 }
      ),
    [cities]
  );

  const liveCities = cities.filter((city) => city.status === 'Live');

  const avgCoverage = liveCities.length ? Math.round(liveCities.reduce((sum, city) => sum + getDriverCoverage(city), 0) / liveCities.length) : 0;

  return (
    <Grid container spacing={3}>
      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{ title: 'Live Cities', percent: trend(totals.live, CITIES_PREVIOUS_PERIOD.liveCities), total: totals.live, icon: 'solar:city-bold', color: 'success' }}
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{
            title: 'Operating Zones',
            percent: trend(totals.operating, CITIES_PREVIOUS_PERIOD.operatingZones),
            total: totals.operating,
            icon: 'solar:map-point-bold',
            color: 'primary',
          }}
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{
            title: 'Restricted Areas',
            percent: trend(totals.restricted, CITIES_PREVIOUS_PERIOD.restrictedAreas),
            total: totals.restricted,
            icon: 'solar:forbidden-circle-bold',
            color: 'error',
          }}
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          item={{
            title: 'Avg Driver Coverage',
            percent: trend(avgCoverage, CITIES_PREVIOUS_PERIOD.avgCoverage),
            total: avgCoverage,
            format: 'percent',
            icon: 'solar:bus-bold',
            color: 'info',
          }}
        />
      </Grid>

      <Grid xs={12} lg={8}>
        <Card sx={{ height: 1 }}>
          <CardHeader title="Coverage Map" subheader="Every city on the platform, positioned by coordinates" />

          <Box sx={{ p: 3 }}>
            <Box
              sx={{
                height: 460,
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 2,
                bgcolor: 'background.neutral',
                backgroundImage: GRID_BACKGROUND,
                backgroundSize: '40px 40px',
              }}
            >
              {placed.map(({ city, x, y }) => {
                const counts = getZoneCounts(city);
                const color = STATUS_COLOR[city.status] || 'default';

                return (
                  <Tooltip key={city.id} arrow title={`${city.name} · ${city.status} · ${counts.operating} operating, ${counts.service} service, ${counts.restricted} restricted`}>
                    <Box
                      onClick={() => onSelectCity(city)}
                      sx={{
                        top: `${y}%`,
                        left: `${x}%`,
                        position: 'absolute',
                        transform: 'translate(-50%, -50%)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.75,
                        cursor: 'pointer',
                      }}
                    >
                      <Box
                        sx={{
                          width: 14,
                          height: 14,
                          flexShrink: 0,
                          borderRadius: '50%',
                          bgcolor: `${color === 'default' ? 'grey' : color}.main`,
                          boxShadow: (theme) => `0 0 0 4px ${theme.palette.background.paper}`,
                        }}
                      />

                      <Box
                        sx={{
                          px: 0.75,
                          py: 0.25,
                          borderRadius: 0.75,
                          typography: 'caption',
                          whiteSpace: 'nowrap',
                          bgcolor: 'background.paper',
                          boxShadow: (theme) => theme.customShadows?.z8,
                        }}
                      >
                        {city.name}
                      </Box>
                    </Box>
                  </Tooltip>
                );
              })}
            </Box>
          </Box>
        </Card>
      </Grid>

      <Grid xs={12} lg={4}>
        <Card sx={{ height: 1 }}>
          <CardHeader title="Zones By City" subheader="Operating, service and restricted fences" />

          <Scrollbar sx={{ maxHeight: 520 }}>
            <Stack spacing={2.5} sx={{ p: 3 }}>
              {cities.map((city) => {
                const counts = getZoneCounts(city);
                const coverage = getDriverCoverage(city);

                return (
                  <Box key={city.id} onClick={() => onSelectCity(city)} sx={{ cursor: 'pointer' }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
                        <Box sx={{ typography: 'subtitle2', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{city.name}</Box>

                        <Box sx={{ typography: 'caption', color: 'text.disabled' }}>{countryById[city.countryId]?.code}</Box>
                      </Stack>

                      <Label variant="soft" color={STATUS_COLOR[city.status] || 'default'}>
                        {city.status}
                      </Label>
                    </Stack>

                    <Stack direction="row" spacing={1.5} sx={{ mt: 0.5, typography: 'caption', color: 'text.secondary' }}>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Iconify icon="solar:map-point-bold" width={14} sx={{ color: 'success.main' }} />
                        {counts.operating}
                      </Stack>

                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Iconify icon="solar:bus-bold" width={14} sx={{ color: 'info.main' }} />
                        {counts.service}
                      </Stack>

                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Iconify icon="solar:forbidden-circle-bold" width={14} sx={{ color: 'error.main' }} />
                        {counts.restricted}
                      </Stack>

                      <Box sx={{ ml: 'auto' }}>{coverage}% covered</Box>
                    </Stack>

                    <LinearProgress variant="determinate" value={coverage} color="info" sx={{ mt: 0.75, height: 5, borderRadius: 1 }} />
                  </Box>
                );
              })}
            </Stack>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}

CitiesCoverageMapTab.propTypes = {
  cities: PropTypes.array.isRequired,
  countryById: PropTypes.object.isRequired,
  onSelectCity: PropTypes.func.isRequired,
};
