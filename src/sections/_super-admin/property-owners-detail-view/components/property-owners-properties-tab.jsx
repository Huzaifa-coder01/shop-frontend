import { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { PROPERTY_STATUS_COLOR, QUALITY_SCORE_COLOR } from '../../property-owners-view/property-owners-config';

// ----------------------------------------------------------------------

export function PropertyOwnerPropertiesTab({ owner }) {
  const [properties, setProperties] = useState(owner?.properties || []);

  const toggleFeatured = (id) => {
    setProperties((current) =>
      current.map((property) =>
        property._id === id
          ? {
              ...property,
              featured: !property.featured,
            }
          : property
      )
    );
  };

  const getQuality = (property) => property?.quality?.score ?? property?.qualityScore ?? 0;

  return (
    <Stack spacing={3}>
      <Card>
        <CardHeader
          title="Property Listings"
          subheader={`${properties.length} properties owned by ${owner?.name}`}
          // action={
          //   <Button variant="contained" startIcon={<Iconify icon="solar:add-circle-bold" />}>
          //     Add Property
          //   </Button>
          // }
        />

        <Stack divider={<Divider />}>
          {properties.length === 0 ? (
            <Box
              sx={{
                py: 8,
                textAlign: 'center',
                color: 'text.disabled',
              }}
            >
              No properties found.
            </Box>
          ) : (
            properties.map((property) => <PropertyRow key={property._id} property={property} onToggleFeatured={toggleFeatured} />)
          )}
        </Stack>
      </Card>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function PropertyRow({ property, onToggleFeatured }) {
  const quality = property?.quality?.score ?? property?.qualityScore ?? 0;

  const qualityLevel = quality >= 90 ? 'excellent' : quality >= 75 ? 'good' : quality >= 50 ? 'average' : 'poor';

  return (
    <Grid container spacing={2} alignItems="center" sx={{ p: 2.5 }}>
      <Grid xs={12} md={4}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            component="img"
            src={property?.images?.[0] || property?.image}
            alt={property?.title}
            sx={{
              width: 90,
              height: 70,
              borderRadius: 1.5,
              objectFit: 'cover',
              bgcolor: 'background.neutral',
            }}
          />

          <Box sx={{ minWidth: 0 }}>
            <Box
              sx={{
                typography: 'subtitle2',
              }}
            >
              {property?.title || 'Untitled Property'}
            </Box>

            <Box
              sx={{
                typography: 'caption',
                color: 'text.secondary',
              }}
            >
              {property?.city || 'N/A'}
            </Box>

            <Box sx={{ mt: 0.75 }}>
              <Label variant="soft" color={PROPERTY_STATUS_COLOR[property?.status] || 'default'}>
                {formatStatus(property?.status)}
              </Label>
            </Box>
          </Box>
        </Stack>
      </Grid>

      <Grid xs={6} md={2}>
        <Info label="Category" value={formatStatus(property?.category) || 'N/A'} />
      </Grid>

      <Grid xs={6} md={2}>
        <Info label="Bookings" value={property?.bookings ?? 0} />
      </Grid>

      <Grid xs={6} md={2}>
        <Info
          label="Quality"
          value={
            <Label variant="soft" color={QUALITY_SCORE_COLOR[qualityLevel] || 'default'}>
              {quality}/100
            </Label>
          }
        />
      </Grid>

      <Grid xs={6} md={2}>
        <Stack
          direction="row"
          justifyContent={{
            xs: 'flex-start',
            md: 'flex-end',
          }}
          spacing={0.5}
        >
          <Button
            size="small"
            variant={property?.featured ? 'contained' : 'outlined'}
            color="warning"
            onClick={() => onToggleFeatured(property._id)}
            startIcon={<Iconify icon="solar:star-bold" />}
          >
            {property?.featured ? 'Featured' : 'Feature'}
          </Button>

          <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:pen-bold" />}>
            Edit
          </Button>
        </Stack>
      </Grid>
    </Grid>
  );
}

PropertyRow.propTypes = {
  property: PropTypes.object.isRequired,
  onToggleFeatured: PropTypes.func.isRequired,
};

// ----------------------------------------------------------------------

function Info({ label, value }) {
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

      <Box
        sx={{
          typography: 'subtitle2',
          mt: 0.5,
        }}
      >
        {value}
      </Box>
    </Box>
  );
}

Info.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

PropertyOwnerPropertiesTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
