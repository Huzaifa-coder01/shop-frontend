import { useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { ActivityTimeline } from 'src/components/activity-timeline';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { varAlpha } from 'src/theme/styles';
import { fDisplayDateTime, fDisplayTime } from 'src/utils/format-time';

import { OTP_EVENT_COLOR, TRIP_STATUS_COLOR } from '../../drivers-view/drivers-config';

// ----------------------------------------------------------------------
// TRIP AUDIT DOT COLOURS
//
// The shared timeline colours actions by keyword, so the vocabulary
// used by trip events is mapped here.
// ----------------------------------------------------------------------

const TRIP_DOT_COLORS = [
  { match: /failed|dispute|late/i, color: 'error' },
  { match: /cancelled/i, color: 'warning' },
  { match: /requested|assigned/i, color: 'info' },
  { match: /accepted|verified|completed|arrived|paid/i, color: 'success' },
];

// ----------------------------------------------------------------------

export function DriversTripAuditTab({ owner }) {
  const trips = useMemo(() => owner?.trips || [], [owner]);

  const [selectedId, setSelectedId] = useState(trips[0]?._id ?? null);

  const selectedTrip = trips.find((trip) => trip._id === selectedId) || trips[0];

  return (
    <Grid container spacing={3}>
      {/* ============================================================ */}
      {/* TRIP LIST */}
      {/* ============================================================ */}

      <Grid xs={12} md={4}>
        <Card sx={{ height: '100%' }}>
          <CardHeader title="Trips" subheader={`${trips.length} trip(s) available to audit`} />

          <Scrollbar sx={{ maxHeight: 620 }}>
            <Stack divider={<Divider />}>
              {trips.length === 0 ? (
                <Box
                  sx={{
                    py: 6,
                    textAlign: 'center',
                    color: 'text.disabled',
                  }}
                >
                  No trips recorded for this account.
                </Box>
              ) : (
                trips.map((trip) => (
                  <Stack
                    key={trip._id}
                    spacing={0.75}
                    onClick={() => setSelectedId(trip._id)}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      bgcolor: (theme) => (selectedTrip?._id === trip._id ? varAlpha(theme.vars.palette.primary.mainChannel, 0.08) : 'transparent'),
                    }}
                  >
                    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                      <Box sx={{ typography: 'subtitle2' }}>{trip.reference}</Box>

                      <Label variant="soft" color={TRIP_STATUS_COLOR[trip.status] || 'default'}>
                        {formatStatus(trip.status)}
                      </Label>
                    </Stack>

                    <Box
                      sx={{
                        typography: 'caption',
                        color: 'text.secondary',
                      }}
                    >
                      {trip.driverName} · {trip.vehiclePlate}
                    </Box>

                    <Box
                      sx={{
                        typography: 'caption',
                        color: 'text.disabled',
                      }}
                    >
                      {trip.requestedAt ? fDisplayDateTime(trip.requestedAt) : 'N/A'}
                    </Box>
                  </Stack>
                ))
              )}
            </Stack>
          </Scrollbar>
        </Card>
      </Grid>

      {/* ============================================================ */}
      {/* TRIP DETAIL */}
      {/* ============================================================ */}

      <Grid xs={12} md={8}>
        {selectedTrip ? (
          <Stack spacing={3}>
            <RouteReplayCard trip={selectedTrip} />

            <TimingsCard trip={selectedTrip} />

            <OtpEventsCard trip={selectedTrip} />

            <Card>
              <CardHeader title="Trip Timeline" subheader="Every recorded action on this trip" />

              <Box sx={{ p: 3 }}>
                <ActivityTimeline auditLog={(selectedTrip.timeline || []).map((entry) => ({ action: entry.action, timestamp: entry.timestamp, actor: entry.actor }))} dotColorKeywords={TRIP_DOT_COLORS} />
              </Box>
            </Card>
          </Stack>
        ) : (
          <Card>
            <Box
              sx={{
                py: 10,
                textAlign: 'center',
                color: 'text.disabled',
              }}
            >
              <Iconify icon="solar:map-arrow-square-bold" width={48} sx={{ mb: 1 }} />

              <Box sx={{ typography: 'h6' }}>No trip selected</Box>
            </Box>
          </Card>
        )}
      </Grid>
    </Grid>
  );
}

// ----------------------------------------------------------------------
// ROUTE REPLAY
// ----------------------------------------------------------------------

function RouteReplayCard({ trip }) {
  const route = useMemo(() => trip?.route || [], [trip]);

  const [step, setStep] = useState(0);

  const [playing, setPlaying] = useState(false);

  const timerRef = useRef(null);

  // Reset the replay whenever a different trip is selected.
  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [trip?._id]);

  useEffect(() => {
    if (!playing) {
      return undefined;
    }

    timerRef.current = setInterval(() => {
      setStep((current) => {
        if (current >= route.length - 1) {
          setPlaying(false);

          return current;
        }

        return current + 1;
      });
    }, 900);

    return () => clearInterval(timerRef.current);
  }, [playing, route.length]);

  const bounds = useMemo(() => {
    if (route.length === 0) {
      return null;
    }

    const lats = route.map((point) => point.lat);
    const lngs = route.map((point) => point.lng);

    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    const latPad = (maxLat - minLat) * 0.15 || 0.01;
    const lngPad = (maxLng - minLng) * 0.15 || 0.01;

    return {
      minLat: minLat - latPad,
      maxLat: maxLat + latPad,
      minLng: minLng - lngPad,
      maxLng: maxLng + lngPad,
    };
  }, [route]);

  const project = (point) => {
    if (!bounds) {
      return { x: 50, y: 50 };
    }

    return {
      x: ((point.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100,
      y: ((bounds.maxLat - point.lat) / (bounds.maxLat - bounds.minLat)) * 100,
    };
  };

  const points = route.map(project);

  const travelled = points.slice(0, step + 1);

  const currentPoint = points[step];

  const currentLeg = route[step];

  return (
    <Card>
      <CardHeader
        title="Route Replay"
        subheader={`${trip.pickup?.address || 'Unknown pickup'} → ${trip.dropoff?.address || 'Unknown drop-off'}`}
        action={
          <Label variant="soft" color={TRIP_STATUS_COLOR[trip.status] || 'default'}>
            {formatStatus(trip.status)}
          </Label>
        }
      />

      <Box sx={{ p: 3, pt: 0 }}>
        {/* PLOT */}

        <Box
          sx={{
            position: 'relative',
            height: 320,
            borderRadius: 2,
            overflow: 'hidden',
            bgcolor: 'background.neutral',
            backgroundImage: (theme) =>
              `linear-gradient(${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)} 1px, transparent 1px),
               linear-gradient(90deg, ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        >
          {route.length === 0 ? (
            <Stack
              alignItems="center"
              justifyContent="center"
              sx={{
                height: 1,
                color: 'text.disabled',
              }}
            >
              <Iconify icon="solar:map-point-remove-bold" width={44} sx={{ mb: 1 }} />

              <Box sx={{ typography: 'body2' }}>No route data captured for this trip.</Box>
            </Stack>
          ) : (
            <>
              <Box
                component="svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  width: 1,
                  height: 1,
                }}
              >
                {/* Full route */}

                <polyline
                  points={points.map((point) => `${point.x},${point.y}`).join(' ')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  strokeDasharray="1.5 1.5"
                  vectorEffect="non-scaling-stroke"
                  style={{ color: 'var(--palette-grey-500)', opacity: 0.5 }}
                />

                {/* Travelled portion */}

                {travelled.length > 1 && (
                  <polyline
                    points={travelled.map((point) => `${point.x},${point.y}`).join(' ')}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                    style={{ color: 'var(--palette-primary-main)' }}
                  />
                )}
              </Box>

              {/* Pickup */}

              <RoutePin position={points[0]} color="success" icon="solar:map-point-bold" label="Pickup" />

              {/* Drop-off */}

              <RoutePin position={points[points.length - 1]} color="error" icon="solar:flag-bold" label="Drop-off" />

              {/* Current position */}

              {currentPoint && <RoutePin position={currentPoint} color="primary" icon="solar:bus-bold" label={currentLeg?.at ? fDisplayTime(currentLeg.at) : ''} pulsing />}
            </>
          )}
        </Box>

        {/* CONTROLS */}

        {route.length > 0 && (
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
            <IconButton color="primary" onClick={() => setPlaying((current) => !current)} disabled={route.length < 2}>
              <Iconify icon={playing ? 'solar:pause-bold' : 'solar:play-bold'} width={22} />
            </IconButton>

            <IconButton
              color="inherit"
              onClick={() => {
                setPlaying(false);
                setStep(0);
              }}
            >
              <Iconify icon="solar:restart-bold" width={20} />
            </IconButton>

            <Slider
              value={step}
              min={0}
              max={Math.max(route.length - 1, 0)}
              step={1}
              marks
              onChange={(event, value) => {
                setPlaying(false);
                setStep(value);
              }}
              sx={{ flex: 1 }}
            />

            <Box
              sx={{
                typography: 'caption',
                color: 'text.secondary',
                whiteSpace: 'nowrap',
                minWidth: 130,
                textAlign: 'right',
              }}
            >
              {currentLeg?.at ? fDisplayTime(currentLeg.at) : 'N/A'} · {currentLeg?.speedKph ?? 0} km/h
            </Box>
          </Stack>
        )}
      </Box>
    </Card>
  );
}

RouteReplayCard.propTypes = {
  trip: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function RoutePin({ position, color, icon, label, pulsing }) {
  if (!position) {
    return null;
  }

  return (
    <Box
      sx={{
        position: 'absolute',
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        zIndex: pulsing ? 3 : 2,
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'common.white',
          bgcolor: `${color}.main`,
          boxShadow: (theme) => theme.customShadows?.z8,
          ...(pulsing && {
            outline: (theme) => `4px solid ${varAlpha(theme.vars.palette[color].mainChannel, 0.24)}`,
          }),
        }}
      >
        <Iconify icon={icon} width={18} />
      </Box>

      {label && (
        <Box
          sx={{
            mt: 0.5,
            px: 0.75,
            py: 0.25,
            borderRadius: 0.75,
            typography: 'caption',
            whiteSpace: 'nowrap',
            bgcolor: 'background.paper',
            boxShadow: (theme) => theme.customShadows?.z1,
          }}
        >
          {label}
        </Box>
      )}
    </Box>
  );
}

RoutePin.propTypes = {
  position: PropTypes.object,
  color: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  label: PropTypes.node,
  pulsing: PropTypes.bool,
};

// ----------------------------------------------------------------------
// TIMINGS
// ----------------------------------------------------------------------

function TimingsCard({ trip }) {
  const acceptanceSeconds = diffSeconds(trip.requestedAt, trip.acceptedAt);

  const pickupSeconds = diffSeconds(trip.acceptedAt, trip.startedAt);

  return (
    <Card>
      <CardHeader title="Timings" subheader="Stage by stage timing for this trip" />

      <Grid container spacing={3} sx={{ p: 3 }}>
        <Grid xs={6} md={3}>
          <TimingItem label="Requested" value={trip.requestedAt ? fDisplayDateTime(trip.requestedAt) : 'N/A'} />
        </Grid>

        <Grid xs={6} md={3}>
          <TimingItem label="Accepted" value={trip.acceptedAt ? fDisplayDateTime(trip.acceptedAt) : 'N/A'} caption={acceptanceSeconds !== null ? `${acceptanceSeconds}s to accept` : null} />
        </Grid>

        <Grid xs={6} md={3}>
          <TimingItem label="Started" value={trip.startedAt ? fDisplayDateTime(trip.startedAt) : 'Not started'} caption={pickupSeconds !== null ? `${Math.round(pickupSeconds / 60)} min to pickup` : null} />
        </Grid>

        <Grid xs={6} md={3}>
          <TimingItem label={trip.cancelledAt ? 'Cancelled' : 'Completed'} value={trip.completedAt ? fDisplayDateTime(trip.completedAt) : trip.cancelledAt ? fDisplayDateTime(trip.cancelledAt) : 'In progress'} caption={trip.cancelledBy ? `by ${trip.cancelledBy}` : null} />
        </Grid>

        <Grid xs={6} md={3}>
          <TimingItem label="Distance" value={`${trip.distanceKm ?? 0} km`} />
        </Grid>

        <Grid xs={6} md={3}>
          <TimingItem label="Duration" value={`${trip.durationMin ?? 0} min`} caption={`${trip.waitingMin ?? 0} min waiting`} />
        </Grid>

        <Grid xs={6} md={3}>
          <TimingItem label="Fare" value={`£${(trip.fare ?? 0).toFixed(2)}`} caption={`${trip.paymentMethod || 'N/A'} · ${(trip.surgeApplied ?? 1).toFixed(1)}x surge`} />
        </Grid>

        <Grid xs={6} md={3}>
          <TimingItem label="Assignment" value={formatStatus(trip.assignmentMode)} caption={trip.rating ? `Rated ${trip.rating} / 5` : 'Not rated'} />
        </Grid>
      </Grid>
    </Card>
  );
}

TimingsCard.propTypes = {
  trip: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function TimingItem({ label, value, caption }) {
  return (
    <Box>
      <Box
        sx={{
          typography: 'caption',
          color: 'text.secondary',
        }}
      >
        {label}
      </Box>

      <Box sx={{ typography: 'subtitle2', mt: 0.25 }}>{value}</Box>

      {caption && (
        <Box
          sx={{
            typography: 'caption',
            color: 'text.disabled',
          }}
        >
          {caption}
        </Box>
      )}
    </Box>
  );
}

TimingItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
  caption: PropTypes.node,
};

// ----------------------------------------------------------------------
// OTP EVENTS
// ----------------------------------------------------------------------

function OtpEventsCard({ trip }) {
  const events = trip?.otpEvents || [];

  const failed = events.filter((event) => event.type === 'failed').length;

  return (
    <Card>
      <CardHeader title="OTP Events" subheader={`${events.length} event(s)${failed > 0 ? ` · ${failed} failed attempt(s)` : ''}`} />

      <Stack divider={<Divider />}>
        {events.length === 0 ? (
          <Box
            sx={{
              py: 5,
              textAlign: 'center',
              color: 'text.disabled',
            }}
          >
            No OTP events recorded.
          </Box>
        ) : (
          events.map((event) => (
            <Stack key={event._id} direction="row" spacing={2} alignItems="center" sx={{ p: 2.5 }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'background.neutral',
                  flexShrink: 0,
                }}
              >
                <Iconify icon="solar:password-bold" width={22} />
              </Box>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ typography: 'subtitle2' }}>
                  Code {event.code} · {formatStatus(event.type)}
                </Box>

                <Box
                  sx={{
                    typography: 'caption',
                    color: 'text.secondary',
                  }}
                >
                  {event.actor} · {event.at ? fDisplayDateTime(event.at) : 'N/A'}
                </Box>
              </Box>

              <Label variant="soft" color={OTP_EVENT_COLOR[event.type] || 'default'}>
                {formatStatus(event.type)}
              </Label>
            </Stack>
          ))
        )}
      </Stack>

      <Stack direction="row" spacing={1} sx={{ p: 2.5 }} justifyContent="flex-end">
        <Button variant="outlined" startIcon={<Iconify icon="solar:download-bold" />}>
          Export Audit Trail
        </Button>
      </Stack>
    </Card>
  );
}

OtpEventsCard.propTypes = {
  trip: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function diffSeconds(from, to) {
  if (!from || !to) {
    return null;
  }

  return Math.round((new Date(to).getTime() - new Date(from).getTime()) / 1000);
}

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversTripAuditTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
