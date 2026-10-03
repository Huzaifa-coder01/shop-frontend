import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

export function PropertyOwnerCalendarTab({ owner }) {
  const properties = owner?.properties || [];

  return (
    <Card>
      <CardHeader
        title="Calendar Overrides"
        subheader="Manage dispute, maintenance and availability overrides"
        action={
          <Button variant="contained" startIcon={<Iconify icon="solar:add-circle-bold" />}>
            Add Override
          </Button>
        }
      />

      <Stack spacing={0}>
        {properties.map((property) => {
          const overrides = property?.calendarOverrides || [];

          return (
            <Box
              key={property._id}
              sx={{
                p: 2.5,
                borderBottom: 1,
                borderColor: 'divider',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ typography: 'subtitle2' }}>{property.title}</Box>

                  <Box
                    sx={{
                      typography: 'caption',
                      color: 'text.secondary',
                    }}
                  >
                    {overrides.length} calendar overrides
                  </Box>
                </Box>

                <Label variant="soft" color={overrides.length ? 'warning' : 'default'}>
                  {overrides.length ? 'Overrides' : 'Normal'}
                </Label>

                <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:calendar-mark-bold" />}>
                  Manage
                </Button>
              </Stack>
            </Box>
          );
        })}

        {!properties.length && (
          <Box
            sx={{
              py: 8,
              textAlign: 'center',
              color: 'text.disabled',
            }}
          >
            No properties available.
          </Box>
        )}
      </Stack>
    </Card>
  );
}

PropertyOwnerCalendarTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
