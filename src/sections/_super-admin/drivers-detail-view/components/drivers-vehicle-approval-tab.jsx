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
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { DOCUMENT_STATUS_COLOR, VEHICLE_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { DOCUMENT_STATUS, getCategoryRule, VEHICLE_STATUS } from '../../drivers-view/mocks/mock-data';

// ----------------------------------------------------------------------

export function DriversVehicleApprovalTab({ owner }) {
  const queue = (owner?.vehicles || []).filter((vehicle) => vehicle.status === VEHICLE_STATUS.PENDING || vehicle.status === VEHICLE_STATUS.CHANGES_REQUESTED || vehicle.status === VEHICLE_STATUS.REJECTED);

  return (
    <Stack spacing={3}>
      <Card>
        <CardHeader title="Vehicle Approval Queue" subheader={`${queue.length} vehicle(s) awaiting document verification`} />

        {queue.length === 0 ? (
          <Box
            sx={{
              p: 8,
              textAlign: 'center',
              color: 'text.disabled',
            }}
          >
            <Iconify icon="solar:check-circle-bold" width={48} sx={{ mb: 1 }} />

            <Box sx={{ typography: 'h6' }}>No vehicles in the queue</Box>

            <Box sx={{ typography: 'body2', mt: 0.5 }}>Every vehicle submission on this account has been reviewed.</Box>
          </Box>
        ) : (
          <Stack divider={<Divider />}>
            {queue.map((vehicle) => (
              <ApprovalItem key={vehicle._id} vehicle={vehicle} />
            ))}
          </Stack>
        )}
      </Card>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function ApprovalItem({ vehicle }) {
  const approval = vehicle?.approval || {};

  const documents = approval.documents || [];

  const verifiedCount = documents.filter((document) => document.status === DOCUMENT_STATUS.VERIFIED).length;

  const rule = getCategoryRule(vehicle?.category);

  const vehicleAge = vehicle?.year ? new Date().getFullYear() - vehicle.year : null;

  const ageBreach = rule && vehicleAge !== null && vehicleAge > rule.maxVehicleAge;

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {/* SUBMISSION */}

        <Grid xs={12} md={6}>
          <Card
            variant="outlined"
            sx={{
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src={vehicle?.image}
              alt={`${vehicle?.make} ${vehicle?.model}`}
              sx={{
                width: '100%',
                height: 260,
                objectFit: 'cover',
                display: 'block',
                bgcolor: 'background.neutral',
              }}
            />

            <Stack spacing={1.5} sx={{ p: 2.5 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                <Box sx={{ typography: 'h6' }}>
                  {vehicle?.make} {vehicle?.model}
                </Box>

                <Label variant="soft" color={VEHICLE_STATUS_COLOR[vehicle?.status] || 'default'}>
                  {formatStatus(vehicle?.status)}
                </Label>
              </Stack>

              <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
                <Chip label={`Plate ${vehicle?.plate}`} />

                <Chip label={`${vehicle?.year}`} />

                <Chip label={formatStatus(vehicle?.category)} />

                <Chip label={`${vehicle?.seats} seats`} />

                <Chip label={vehicle?.colour} />
              </Stack>

              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.secondary',
                }}
              >
                VIN {vehicle?.vin || 'N/A'} · submitted {approval.submittedAt ? fDisplayDateTime(approval.submittedAt) : 'N/A'}
              </Box>

              {approval.rejectionReason && (
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: 'error.lighter',
                    color: 'error.dark',
                    typography: 'body2',
                  }}
                >
                  {approval.rejectionReason}
                </Box>
              )}
            </Stack>
          </Card>
        </Grid>

        {/* DOCUMENT VERIFICATION */}

        <Grid xs={12} md={6}>
          <Card
            variant="outlined"
            sx={{
              height: '100%',
            }}
          >
            <CardHeader title="Document Verification" subheader={`${verifiedCount} of ${documents.length} documents verified`} />

            <Stack spacing={0} sx={{ px: 2.5 }} divider={<Divider />}>
              {documents.length === 0 ? (
                <Box
                  sx={{
                    py: 4,
                    textAlign: 'center',
                    color: 'text.disabled',
                  }}
                >
                  No documents submitted.
                </Box>
              ) : (
                documents.map((document) => <DocumentRow key={document._id} document={document} />)
              )}
            </Stack>

            <Stack spacing={2.5} sx={{ p: 2.5 }}>
              <Divider />

              <ReviewRow label="Category" value={formatStatus(vehicle?.category)} />

              <ReviewRow
                label="Category Age Limit"
                value={
                  rule ? (
                    <Label variant="soft" color={ageBreach ? 'error' : 'success'}>
                      {vehicleAge} yrs / max {rule.maxVehicleAge} yrs
                    </Label>
                  ) : (
                    'N/A'
                  )
                }
              />

              <ReviewRow label="Reviewed By" value={approval.reviewedBy || 'Not reviewed'} />

              <ReviewRow label="Reviewed At" value={approval.reviewedAt ? fDisplayDateTime(approval.reviewedAt) : 'N/A'} />

              <Divider />

              <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
                <Button variant="contained" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />}>
                  Approve Vehicle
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
  vehicle: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function DocumentRow({ document }) {
  return (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 2 }}>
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
        <Iconify icon="solar:file-text-bold" width={24} />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ typography: 'subtitle2' }}>{document.name}</Box>

        <Box
          sx={{
            typography: 'caption',
            color: 'text.secondary',
          }}
        >
          {document.type}
          {document.expiresAt ? ` · expires ${fDisplayDate(document.expiresAt)}` : ' · no expiry'}
        </Box>
      </Box>

      <Label variant="soft" color={DOCUMENT_STATUS_COLOR[document.status] || 'default'}>
        {formatStatus(document.status)}
      </Label>

      <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:eye-bold" />}>
        View
      </Button>
    </Stack>
  );
}

DocumentRow.propTypes = {
  document: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function ReviewRow({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between" spacing={2}>
      <Box
        sx={{
          typography: 'body2',
          color: 'text.secondary',
        }}
      >
        {label}
      </Box>

      <Box sx={{ typography: 'subtitle2', textAlign: 'right' }}>{value || 'N/A'}</Box>
    </Stack>
  );
}

ReviewRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function Chip({ label }) {
  return (
    <Box
      sx={{
        typography: 'caption',
        px: 1,
        py: 0.5,
        borderRadius: 1,
        bgcolor: 'background.neutral',
      }}
    >
      {label}
    </Box>
  );
}

Chip.propTypes = {
  label: PropTypes.node,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversVehicleApprovalTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
