import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { OCCUPANCY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

export function AppOccupancy() {
  return (
    <Card sx={{ height: '100%' }}>
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">Occupancy & Utilisation</Typography>

        <Typography variant="body2" color="text.secondary">
          Property occupancy and fleet utilisation
        </Typography>

        <Stack spacing={3} sx={{ mt: 4 }}>
          <UtilisationItem title="Property Occupancy" value={OCCUPANCY_DATA.propertyOccupancy} icon="solar:home-2-bold" color="primary" />

          <UtilisationItem title="Fleet Utilisation" value={OCCUPANCY_DATA.fleetUtilisation} icon="solar:bus-bold" color="success" />

          <UtilisationItem title="Vehicle Availability" value={OCCUPANCY_DATA.vehicleAvailability} icon="solar:check-circle-bold" color="info" />
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Stack direction="row" justifyContent="space-between">
          <Box>
            <Typography variant="caption" color="text.secondary">
              Occupied Properties
            </Typography>

            <Typography variant="h6">
              {OCCUPANCY_DATA.occupiedProperties}/{OCCUPANCY_DATA.totalProperties}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary">
              Active Fleet
            </Typography>

            <Typography variant="h6">
              {OCCUPANCY_DATA.activeVehicles}/{OCCUPANCY_DATA.totalVehicles}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Card>
  );
}

// ----------------------------------------------------------------------

function UtilisationItem({ title, value, icon, color }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Iconify icon={icon} width={25} />

      <Box sx={{ flex: 1 }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2">{title}</Typography>

          <Typography variant="subtitle2">{value}%</Typography>
        </Stack>

        <LinearProgress
          variant="determinate"
          value={value}
          color={color}
          sx={{
            mt: 1,
            height: 7,
            borderRadius: 1,
          }}
        />
      </Box>
    </Stack>
  );
}
