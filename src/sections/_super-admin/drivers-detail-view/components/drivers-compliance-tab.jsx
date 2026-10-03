import { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { COMPLIANCE_STATUS_COLOR, VEHICLE_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { COMPLIANCE_STATUS, EXPIRY_WARNING_DAYS, getVehicleComplianceItems, shouldAutoSuspend } from '../../drivers-view/mocks/mock-data';

// ----------------------------------------------------------------------

export function DriversComplianceTab({ owner }) {
  const [vehicles, setVehicles] = useState(owner?.vehicles || []);

  // --------------------------------------------------------------------
  // AUTO SUSPENSION TOGGLE
  // --------------------------------------------------------------------

  const handleToggleAutoSuspend = (vehicleId) => {
    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle._id === vehicleId
          ? {
              ...vehicle,
              compliance: {
                ...vehicle.compliance,
                autoSuspend: !vehicle?.compliance?.autoSuspend,
              },
            }
          : vehicle
      )
    );
  };

  // --------------------------------------------------------------------
  // SUMMARY
  // --------------------------------------------------------------------

  const allItems = vehicles.flatMap((vehicle) => getVehicleComplianceItems(vehicle));

  const expired = allItems.filter((item) => item.status === COMPLIANCE_STATUS.EXPIRED).length;

  const expiringSoon = allItems.filter((item) => item.status === COMPLIANCE_STATUS.EXPIRING_SOON).length;

  const missing = allItems.filter((item) => item.status === COMPLIANCE_STATUS.MISSING).length;

  const autoSuspended = vehicles.filter((vehicle) => vehicle?.compliance?.autoSuspendedAt).length;

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* SUMMARY */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Expired Documents" value={expired} icon="solar:danger-triangle-bold" color="error" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label={`Expiring in ${EXPIRY_WARNING_DAYS} Days`} value={expiringSoon} icon="solar:calendar-mark-bold" color="warning" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Missing Documents" value={missing} icon="solar:file-corrupted-bold" color="info" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Auto Suspended" value={autoSuspended} icon="solar:lock-bold" color="error" />
        </Grid>
      </Grid>

      {/* ============================================================ */}
      {/* PER VEHICLE TRACKING */}
      {/* ============================================================ */}

      <Card>
        <CardHeader
          title="Registration & Insurance Expiry Tracking"
          subheader={`Documents expiring within ${EXPIRY_WARNING_DAYS} days are flagged. When auto suspension is on, a vehicle is taken off the market the moment a document lapses.`}
        />

        <Stack divider={<Divider />}>
          {vehicles.length === 0 ? (
            <Box
              sx={{
                py: 8,
                textAlign: 'center',
                color: 'text.disabled',
              }}
            >
              No vehicles registered on this account.
            </Box>
          ) : (
            vehicles.map((vehicle) => <VehicleComplianceBlock key={vehicle._id} vehicle={vehicle} onToggleAutoSuspend={handleToggleAutoSuspend} />)
          )}
        </Stack>
      </Card>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function VehicleComplianceBlock({ vehicle, onToggleAutoSuspend }) {
  const items = getVehicleComplianceItems(vehicle);

  const autoSuspendPending = shouldAutoSuspend(vehicle);

  const autoSuspendedAt = vehicle?.compliance?.autoSuspendedAt;

  return (
    <Box sx={{ p: 2.5 }}>
      {/* HEADER */}

      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2} flexWrap="wrap" rowGap={1.5} sx={{ mb: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            component="img"
            src={vehicle?.image}
            alt={`${vehicle?.make} ${vehicle?.model}`}
            sx={{
              width: 64,
              height: 50,
              borderRadius: 1.5,
              objectFit: 'cover',
              bgcolor: 'background.neutral',
              flexShrink: 0,
            }}
          />

          <Box>
            <Box sx={{ typography: 'subtitle2' }}>
              {vehicle?.make} {vehicle?.model} · {vehicle?.plate}
            </Box>

            <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }} flexWrap="wrap" rowGap={0.5}>
              <Label variant="soft" color={VEHICLE_STATUS_COLOR[vehicle?.status] || 'default'}>
                {formatStatus(vehicle?.status)}
              </Label>

              {autoSuspendedAt && (
                <Label variant="soft" color="error">
                  Auto suspended {fDisplayDate(autoSuspendedAt)}
                </Label>
              )}
            </Stack>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              typography: 'body2',
              color: 'text.secondary',
            }}
          >
            Auto suspension
          </Box>

          <Switch checked={Boolean(vehicle?.compliance?.autoSuspend)} onChange={() => onToggleAutoSuspend(vehicle._id)} />

          <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:upload-bold" />}>
            Upload Renewal
          </Button>
        </Stack>
      </Stack>

      {/* AUTO SUSPENSION BANNER */}

      {vehicle?.compliance?.autoSuspend && autoSuspendPending && (
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          sx={{
            p: 1.5,
            mb: 2,
            borderRadius: 1,
            bgcolor: 'error.lighter',
            color: 'error.dark',
          }}
        >
          <Iconify icon="solar:danger-triangle-bold" width={22} />

          <Box sx={{ typography: 'body2' }}>
            {vehicle?.compliance?.autoSuspendReason || 'A required document has expired.'} This vehicle is held off the market until the document is renewed.
          </Box>
        </Stack>
      )}

      {!vehicle?.compliance?.autoSuspend && (
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          sx={{
            p: 1.5,
            mb: 2,
            borderRadius: 1,
            bgcolor: 'background.neutral',
            color: 'text.secondary',
          }}
        >
          <Iconify icon="solar:info-circle-bold" width={22} />

          <Box sx={{ typography: 'body2' }}>Auto suspension is off for this vehicle. Expiries must be actioned manually.</Box>
        </Stack>
      )}

      {/* DOCUMENT ROWS */}

      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid key={item.key} xs={12} sm={6} md={3}>
            <ComplianceCard item={item} />
          </Grid>
        ))}
      </Grid>

      {autoSuspendedAt && (
        <Box
          sx={{
            mt: 2,
            typography: 'caption',
            color: 'text.disabled',
          }}
        >
          Suspension applied automatically at {fDisplayDateTime(autoSuspendedAt)}.
        </Box>
      )}
    </Box>
  );
}

VehicleComplianceBlock.propTypes = {
  vehicle: PropTypes.object.isRequired,
  onToggleAutoSuspend: PropTypes.func.isRequired,
};

// ----------------------------------------------------------------------

function ComplianceCard({ item }) {
  const daysLabel =
    item.daysRemaining === null
      ? 'No expiry recorded'
      : item.daysRemaining < 0
        ? `Expired ${Math.abs(item.daysRemaining)} day(s) ago`
        : `${item.daysRemaining} day(s) remaining`;

  return (
    <Card variant="outlined" sx={{ p: 2, height: '100%' }}>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
        <Iconify icon={item.icon} width={20} sx={{ color: 'text.secondary' }} />

        <Box sx={{ typography: 'subtitle2' }}>{item.label}</Box>
      </Stack>

      <Label variant="soft" color={COMPLIANCE_STATUS_COLOR[item.status] || 'default'}>
        {formatStatus(item.status)}
      </Label>

      <Box
        sx={{
          mt: 1,
          typography: 'caption',
          color: 'text.secondary',
          display: 'block',
        }}
      >
        {item.reference || 'No reference'}
      </Box>

      <Box
        sx={{
          typography: 'caption',
          color: 'text.disabled',
          display: 'block',
        }}
      >
        {item.issuer || 'Unknown issuer'}
      </Box>

      <Box
        sx={{
          mt: 1,
          typography: 'caption',
          color: item.status === COMPLIANCE_STATUS.EXPIRED ? 'error.main' : item.status === COMPLIANCE_STATUS.EXPIRING_SOON ? 'warning.main' : 'text.secondary',
        }}
      >
        {item.expiresAt ? `${fDisplayDate(item.expiresAt)} · ${daysLabel}` : daysLabel}
      </Box>
    </Card>
  );
}

ComplianceCard.propTypes = {
  item: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function SummaryTile({ label, value, icon, color }) {
  return (
    <Card sx={{ p: 2.5, height: '100%' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${color}.lighter`,
            color: `${color}.main`,
            flexShrink: 0,
          }}
        >
          <Iconify icon={icon} width={24} />
        </Box>

        <Box>
          <Box
            sx={{
              typography: 'caption',
              color: 'text.secondary',
            }}
          >
            {label}
          </Box>

          <Box sx={{ typography: 'h5' }}>{value}</Box>
        </Box>
      </Stack>
    </Card>
  );
}

SummaryTile.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversComplianceTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
