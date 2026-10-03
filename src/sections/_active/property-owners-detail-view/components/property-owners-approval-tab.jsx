import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function PropertyOwnerApprovalQueueTab({ owner }) {
  const pendingProperties = (owner?.properties || []).filter((property) => property.status === 'pending');

  const getQualityScore = (property) => property?.quality?.score ?? property?.qualityScore ?? 0;

  return (
    <Stack spacing={3}>
      <Card>
        <CardHeader title="Property Approval Queue" subheader={`${pendingProperties.length} listing(s) waiting for review`} />

        {pendingProperties.length === 0 ? (
          <Box
            sx={{
              p: 8,
              textAlign: 'center',
              color: 'text.disabled',
            }}
          >
            <Iconify icon="solar:check-circle-bold" width={48} sx={{ mb: 1 }} />

            <Box sx={{ typography: 'h6' }}>No pending properties</Box>

            <Box sx={{ typography: 'body2', mt: 0.5 }}>All property submissions have been reviewed.</Box>
          </Box>
        ) : (
          <Stack divider={<Divider />}>
            {pendingProperties.map((property) => (
              <ApprovalItem key={property._id} property={property} />
            ))}
          </Stack>
        )}
      </Card>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function ApprovalItem({ property }) {
  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {/* CURRENT LISTING */}

        <Grid xs={12} md={6}>
          <Card
            variant="outlined"
            sx={{
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src={property?.images?.[0] || property?.image}
              alt={property?.title}
              sx={{
                width: '100%',
                height: 260,
                objectFit: 'cover',
                display: 'block',
              }}
            />

            <Stack spacing={1.5} sx={{ p: 2.5 }}>
              <Box sx={{ typography: 'h6' }}>{property?.title}</Box>

              <Box
                sx={{
                  typography: 'body2',
                  color: 'text.secondary',
                }}
              >
                {property?.description || 'No description provided.'}
              </Box>

              <Stack direction="row" spacing={1} flexWrap="wrap">
                {(property?.amenities || []).map((amenity) => (
                  <Box
                    key={amenity}
                    sx={{
                      typography: 'caption',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1,
                      bgcolor: 'background.neutral',
                    }}
                  >
                    {amenity}
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Card>
        </Grid>

        {/* ADMIN REVIEW */}

        <Grid xs={12} md={6}>
          <Card
            variant="outlined"
            sx={{
              height: '100%',
            }}
          >
            <CardHeader title="Admin Review" subheader="Review listing before publication" />

            <Stack spacing={2.5} sx={{ p: 2.5 }}>
              <ReviewRow label="Category" value={formatStatus(property?.category)} />

              <ReviewRow label="Photo Count" value={property?.quality?.photoCount ?? 0} />

              <ReviewRow label="Description Length" value={`${property?.description?.length ?? property?.quality?.descriptionLength ?? 0} characters`} />

              <ReviewRow label="Quality Score" value={`${getQualityScore(property)}/100`} />

              <Divider />

              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Button variant="contained" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />}>
                  Approve
                </Button>

                <Button variant="outlined" color="warning" startIcon={<Iconify icon="solar:pen-bold" />}>
                  Request Changes
                </Button>

                <Button variant="outlined" color="error" startIcon={<Iconify icon="solar:close-circle-bold" />}>
                  Reject
                </Button>
              </Stack>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

ApprovalItem.propTypes = {
  property: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function ReviewRow({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between">
      <Box
        sx={{
          typography: 'body2',
          color: 'text.secondary',
        }}
      >
        {label}
      </Box>

      <Box sx={{ typography: 'subtitle2' }}>{value || 'N/A'}</Box>
    </Stack>
  );
}

ReviewRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

PropertyOwnerApprovalQueueTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
