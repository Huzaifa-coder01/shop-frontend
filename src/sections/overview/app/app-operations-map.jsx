import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { ACTIVE_OPERATIONS } from './mocks/mock-data';

export function AppOperationsMap() {
  return (
    <Card>
      <Box sx={{ p: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={2}>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">Live Operations</Typography>

              <Chip label="LIVE" color="success" size="small" icon={<Iconify icon="eva:radio-fill" />} />
            </Stack>

            <Typography variant="body2" color="text.secondary">
              Active drivers and trips across the platform
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip icon={<Iconify icon="solar:steering-wheel-bold" />} label={`${ACTIVE_OPERATIONS.activeDrivers} Drivers`} size="small" variant="outlined" />

            <Chip icon={<Iconify icon="solar:route-bold" />} label={`${ACTIVE_OPERATIONS.activeTrips} Trips`} size="small" variant="outlined" />
          </Stack>
        </Stack>

        <Box
          sx={{
            position: 'relative',
            mt: 3,
            height: 400,
            overflow: 'hidden',
            borderRadius: 2,
            bgcolor: 'background.neutral',
            backgroundImage: `
              linear-gradient(
                rgba(145,158,171,0.15) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                rgba(145,158,171,0.15) 1px,
                transparent 1px
              )
            `,
            backgroundSize: '40px 40px',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              position: 'absolute',
              top: 15,
              left: 15,
              px: 1,
              py: 0.5,
              borderRadius: 1,
              bgcolor: 'background.paper',
              boxShadow: 2,
            }}
          >
            Active Drivers
          </Typography>

          {ACTIVE_OPERATIONS.locations.map((location) => (
            <Tooltip key={location.id} title={`${location.driver} • ` + `${location.city} • ` + `${location.status}`}>
              <Box
                sx={{
                  position: 'absolute',
                  left: `${location.x}%`,
                  top: `${location.y}%`,
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  bgcolor: location.status === 'On Trip' ? 'success.main' : 'warning.main',
                  color: 'common.white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '3px solid',
                  borderColor: 'background.paper',
                  boxShadow: 3,
                  cursor: 'pointer',
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <Iconify icon="solar:steering-wheel-bold" width={19} />
              </Box>
            </Tooltip>
          ))}

          {ACTIVE_OPERATIONS.trips.map((trip) => (
            <Tooltip key={trip.id} title={`${trip.id} • ${trip.city}`}>
              <Box
                sx={{
                  position: 'absolute',
                  left: `${trip.x}%`,
                  top: `${trip.y}%`,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: 'error.main',
                  border: '2px solid',
                  borderColor: 'background.paper',
                  cursor: 'pointer',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            </Tooltip>
          ))}
        </Box>
      </Box>
    </Card>
  );
}
