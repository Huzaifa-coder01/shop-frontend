import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { varAlpha } from 'src/theme/styles';
import { fToNow } from 'src/utils/format-time';

import { DRIVER_ONLINE_STATUS_COLOR, DRIVER_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { DRIVER_ONLINE_STATUS } from '../../drivers-view/mocks/mock-data';

// ----------------------------------------------------------------------
// STATUS FILTERS
// ----------------------------------------------------------------------

const STATUS_FILTERS = [
  { value: 'all', label: 'All Drivers', color: 'default', icon: 'solar:users-group-rounded-bold' },
  { value: DRIVER_ONLINE_STATUS.ONLINE, label: 'Online', color: 'success', icon: 'solar:wi-fi-router-bold' },
  { value: DRIVER_ONLINE_STATUS.ON_TRIP, label: 'On Trip', color: 'info', icon: 'solar:map-arrow-square-bold' },
  { value: DRIVER_ONLINE_STATUS.OFFLINE, label: 'Offline', color: 'default', icon: 'solar:moon-sleep-bold' },
];

// ----------------------------------------------------------------------

export function DriversLiveMapTab({ owner }) {
  const drivers = useMemo(() => owner?.drivers || [], [owner]);

  const [filter, setFilter] = useState('all');

  const [selectedId, setSelectedId] = useState(null);

  const visibleDrivers = useMemo(() => (filter === 'all' ? drivers : drivers.filter((driver) => driver.onlineStatus === filter)), [drivers, filter]);

  // --------------------------------------------------------------------
  // MAP BOUNDS
  //
  // Latitude / longitude are projected into the plot area so the
  // pins keep their relative positions without a tile provider.
  // --------------------------------------------------------------------

  const bounds = useMemo(() => {
    const points = drivers.map((driver) => driver?.location).filter((location) => location?.lat && location?.lng);

    if (points.length === 0) {
      return null;
    }

    const lats = points.map((point) => point.lat);
    const lngs = points.map((point) => point.lng);

    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    // A flat padding keeps a single driver away from the very edge.
    const latPad = (maxLat - minLat) * 0.25 || 0.02;
    const lngPad = (maxLng - minLng) * 0.25 || 0.02;

    return {
      minLat: minLat - latPad,
      maxLat: maxLat + latPad,
      minLng: minLng - lngPad,
      maxLng: maxLng + lngPad,
    };
  }, [drivers]);

  const project = (location) => {
    if (!bounds || !location?.lat || !location?.lng) {
      return { left: '50%', top: '50%' };
    }

    const left = ((location.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;

    const top = ((bounds.maxLat - location.lat) / (bounds.maxLat - bounds.minLat)) * 100;

    return { left: `${left}%`, top: `${top}%` };
  };

  const counts = {
    all: drivers.length,
    [DRIVER_ONLINE_STATUS.ONLINE]: drivers.filter((driver) => driver.onlineStatus === DRIVER_ONLINE_STATUS.ONLINE).length,
    [DRIVER_ONLINE_STATUS.ON_TRIP]: drivers.filter((driver) => driver.onlineStatus === DRIVER_ONLINE_STATUS.ON_TRIP).length,
    [DRIVER_ONLINE_STATUS.OFFLINE]: drivers.filter((driver) => driver.onlineStatus === DRIVER_ONLINE_STATUS.OFFLINE).length,
  };

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* STATUS TILES */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        {STATUS_FILTERS.map((status) => (
          <Grid key={status.value} xs={12} sm={6} md={3}>
            <Card
              onClick={() => setFilter(status.value)}
              sx={{
                p: 2.5,
                height: '100%',
                cursor: 'pointer',
                border: (theme) => `solid 1.5px ${filter === status.value ? theme.vars.palette.primary.main : 'transparent'}`,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: status.color === 'default' ? 'text.secondary' : `${status.color}.main`,
                    bgcolor: (theme) => (status.color === 'default' ? theme.vars.palette.background.neutral : varAlpha(theme.vars.palette[status.color].mainChannel, 0.16)),
                  }}
                >
                  <Iconify icon={status.icon} width={24} />
                </Box>

                <Box>
                  <Box
                    sx={{
                      typography: 'caption',
                      color: 'text.secondary',
                    }}
                  >
                    {status.label}
                  </Box>

                  <Box sx={{ typography: 'h5' }}>{counts[status.value] ?? 0}</Box>
                </Box>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* ========================================================== */}
        {/* MAP */}
        {/* ========================================================== */}

        <Grid xs={12} md={8}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Live Driver Map"
              subheader={`${visibleDrivers.length} driver(s) shown · positions update as drivers report location`}
              action={
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <LegendDot color="success" label="Online" />

                  <LegendDot color="info" label="On trip" />

                  <LegendDot color="default" label="Offline" />
                </Stack>
              }
            />

            <Box sx={{ p: 3, pt: 0 }}>
              <Box
                sx={{
                  position: 'relative',
                  height: 460,
                  borderRadius: 2,
                  overflow: 'hidden',
                  bgcolor: 'background.neutral',
                  backgroundImage: (theme) =>
                    `linear-gradient(${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)} 1px, transparent 1px),
                     linear-gradient(90deg, ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)} 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }}
              >
                {visibleDrivers.length === 0 ? (
                  <Stack
                    alignItems="center"
                    justifyContent="center"
                    sx={{
                      height: 1,
                      color: 'text.disabled',
                    }}
                  >
                    <Iconify icon="solar:map-point-remove-bold" width={48} sx={{ mb: 1 }} />

                    <Box sx={{ typography: 'body2' }}>No drivers matching this status.</Box>
                  </Stack>
                ) : (
                  visibleDrivers.map((driver) => {
                    const position = project(driver?.location);

                    const color = DRIVER_ONLINE_STATUS_COLOR[driver?.onlineStatus] || 'default';

                    const selected = selectedId === driver._id;

                    return (
                      <Tooltip key={driver._id} title={`${driver.name} · ${formatStatus(driver.onlineStatus)} · ${driver?.location?.area || 'Unknown area'}`} arrow>
                        <Box
                          onClick={() => setSelectedId(driver._id)}
                          sx={{
                            position: 'absolute',
                            left: position.left,
                            top: position.top,
                            transform: 'translate(-50%, -50%)',
                            cursor: 'pointer',
                            zIndex: selected ? 3 : 2,
                          }}
                        >
                          <Avatar
                            src={driver.avatar}
                            alt={driver.name}
                            sx={{
                              width: selected ? 48 : 40,
                              height: selected ? 48 : 40,
                              border: (theme) => `solid 3px ${color === 'default' ? theme.vars.palette.grey[500] : theme.vars.palette[color].main}`,
                              boxShadow: (theme) => theme.customShadows?.z8,
                            }}
                          >
                            {driver.name?.charAt(0)}
                          </Avatar>

                          <Box
                            sx={{
                              mt: 0.5,
                              px: 0.75,
                              py: 0.25,
                              borderRadius: 0.75,
                              typography: 'caption',
                              textAlign: 'center',
                              whiteSpace: 'nowrap',
                              bgcolor: 'background.paper',
                              boxShadow: (theme) => theme.customShadows?.z1,
                            }}
                          >
                            {driver.name?.split(' ')[0]}
                          </Box>
                        </Box>
                      </Tooltip>
                    );
                  })
                )}
              </Box>
            </Box>
          </Card>
        </Grid>

        {/* ========================================================== */}
        {/* DRIVER LIST */}
        {/* ========================================================== */}

        <Grid xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title="Driver Status" subheader="Tap a driver to highlight them on the map" />

            <Scrollbar sx={{ maxHeight: 520 }}>
              <Stack divider={<Divider />}>
                {visibleDrivers.length === 0 ? (
                  <Box
                    sx={{
                      py: 6,
                      textAlign: 'center',
                      color: 'text.disabled',
                    }}
                  >
                    No drivers matching this status.
                  </Box>
                ) : (
                  visibleDrivers.map((driver) => (
                    <Stack
                      key={driver._id}
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      onClick={() => setSelectedId(driver._id)}
                      sx={{
                        p: 2,
                        cursor: 'pointer',
                        bgcolor: (theme) => (selectedId === driver._id ? varAlpha(theme.vars.palette.primary.mainChannel, 0.08) : 'transparent'),
                      }}
                    >
                      <Avatar src={driver.avatar} alt={driver.name} sx={{ width: 44, height: 44 }}>
                        {driver.name?.charAt(0)}
                      </Avatar>

                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ typography: 'subtitle2' }}>{driver.name}</Box>

                        <Box
                          sx={{
                            typography: 'caption',
                            color: 'text.secondary',
                          }}
                        >
                          {driver?.location?.area || 'Unknown area'}
                        </Box>

                        <Box
                          sx={{
                            typography: 'caption',
                            color: 'text.disabled',
                            display: 'block',
                          }}
                        >
                          Updated {driver?.location?.updatedAt ? fToNow(driver.location.updatedAt) : 'N/A'}
                        </Box>
                      </Box>

                      <Stack spacing={0.5} alignItems="flex-end">
                        <Label variant="soft" color={DRIVER_ONLINE_STATUS_COLOR[driver.onlineStatus] || 'default'}>
                          {formatStatus(driver.onlineStatus)}
                        </Label>

                        <Label variant="soft" color={DRIVER_STATUS_COLOR[driver.status] || 'default'}>
                          {formatStatus(driver.status)}
                        </Label>
                      </Stack>
                    </Stack>
                  ))
                )}
              </Stack>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function LegendDot({ color, label }) {
  return (
    <Stack direction="row" spacing={0.75} alignItems="center">
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          bgcolor: color === 'default' ? 'grey.500' : `${color}.main`,
        }}
      />

      <Box
        sx={{
          typography: 'caption',
          color: 'text.secondary',
        }}
      >
        {label}
      </Box>
    </Stack>
  );
}

LegendDot.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversLiveMapTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
