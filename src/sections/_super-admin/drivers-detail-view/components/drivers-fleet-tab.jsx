import { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import LinearProgress from '@mui/material/LinearProgress';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate } from 'src/utils/format-time';

import { MAINTENANCE_STATUS_COLOR, VEHICLE_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { MAINTENANCE_STATUS, VEHICLE_STATUS } from '../../drivers-view/mocks/mock-data';

import { DriversStatusDialog, VEHICLE_STATUS_DIALOG_OPTIONS } from './drivers-status-dialog';

// ----------------------------------------------------------------------
// MAINTENANCE OPTIONS
// ----------------------------------------------------------------------

const MAINTENANCE_OPTIONS = [
  { value: MAINTENANCE_STATUS.OPERATIONAL, label: 'Operational' },
  { value: MAINTENANCE_STATUS.SERVICE_DUE, label: 'Service Due' },
  { value: MAINTENANCE_STATUS.IN_SERVICE, label: 'In Service' },
  { value: MAINTENANCE_STATUS.GROUNDED, label: 'Grounded' },
];

// ----------------------------------------------------------------------

export function DriversFleetTab({ owner }) {
  const [vehicles, setVehicles] = useState(owner?.vehicles || []);

  const statusDialog = useBoolean();

  const [selectedVehicle, setSelectedVehicle] = useState(null);

  // --------------------------------------------------------------------
  // MAINTENANCE STATUS CHANGE
  // --------------------------------------------------------------------

  const handleMaintenanceChange = (vehicleId, maintenanceStatus) => {
    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle._id === vehicleId
          ? {
              ...vehicle,
              maintenance: {
                ...vehicle.maintenance,
                status: maintenanceStatus,
              },
            }
          : vehicle
      )
    );
  };

  // --------------------------------------------------------------------
  // TAKE OFF / RETURN TO MARKET
  // --------------------------------------------------------------------

  const handleToggleMarket = (vehicleId) => {
    setVehicles((current) =>
      current.map((vehicle) => {
        if (vehicle._id !== vehicleId) {
          return vehicle;
        }

        const offMarket = !vehicle?.maintenance?.offMarket;

        return {
          ...vehicle,
          status: offMarket ? VEHICLE_STATUS.OFF_MARKET : VEHICLE_STATUS.ACTIVE,
          maintenance: {
            ...vehicle.maintenance,
            offMarket,
            offMarketReason: offMarket ? 'Taken off the market by an admin' : null,
            offMarketSince: offMarket ? new Date().toISOString() : null,
          },
        };
      })
    );
  };

  // --------------------------------------------------------------------
  // SUSPEND / REINSTATE
  // --------------------------------------------------------------------

  const handleOpenStatusDialog = (vehicle) => {
    setSelectedVehicle(vehicle);
    statusDialog.onTrue();
  };

  const handleSaveStatus = (status) => {
    if (!selectedVehicle) {
      return;
    }

    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle._id === selectedVehicle._id
          ? {
              ...vehicle,
              status,
              maintenance: {
                ...vehicle.maintenance,
                offMarket: status !== VEHICLE_STATUS.ACTIVE,
                offMarketReason: status === VEHICLE_STATUS.ACTIVE ? null : `Vehicle ${status.replace(/_/g, ' ')} by an admin`,
                offMarketSince: status === VEHICLE_STATUS.ACTIVE ? null : new Date().toISOString(),
              },
            }
          : vehicle
      )
    );
  };

  // --------------------------------------------------------------------
  // SUMMARY
  // --------------------------------------------------------------------

  const onMarket = vehicles.filter((vehicle) => !vehicle?.maintenance?.offMarket).length;

  const inMaintenance = vehicles.filter((vehicle) => vehicle?.maintenance?.status === MAINTENANCE_STATUS.IN_SERVICE || vehicle?.maintenance?.status === MAINTENANCE_STATUS.GROUNDED).length;

  const serviceDue = vehicles.filter((vehicle) => vehicle?.maintenance?.status === MAINTENANCE_STATUS.SERVICE_DUE).length;

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* MAINTENANCE SUMMARY */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Fleet Size" value={vehicles.length} icon="solar:bus-bold" color="primary" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="On the Market" value={onMarket} icon="solar:check-circle-bold" color="success" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Service Due" value={serviceDue} icon="solar:wrench-bold" color="warning" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="In Maintenance" value={inMaintenance} icon="solar:danger-triangle-bold" color="error" />
        </Grid>
      </Grid>

      {/* ============================================================ */}
      {/* VEHICLE LIST */}
      {/* ============================================================ */}

      <Card>
        <CardHeader
          title="Fleet & Maintenance Control"
          subheader={`${vehicles.length} vehicle(s) owned by ${owner?.name}. Change the maintenance state or take a vehicle off the market.`}
          action={
            <Button variant="contained" startIcon={<Iconify icon="solar:add-circle-bold" />}>
              Add Vehicle
            </Button>
          }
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
            vehicles.map((vehicle) => (
              <VehicleRow
                key={vehicle._id}
                vehicle={vehicle}
                onMaintenanceChange={handleMaintenanceChange}
                onToggleMarket={handleToggleMarket}
                onOpenStatusDialog={handleOpenStatusDialog}
              />
            ))
          )}
        </Stack>
      </Card>

      <DriversStatusDialog
        open={statusDialog.value}
        status={selectedVehicle?.status}
        onClose={statusDialog.onFalse}
        onSave={handleSaveStatus}
        title="Update Vehicle Status"
        description={`Suspend or reinstate ${selectedVehicle?.make || ''} ${selectedVehicle?.model || ''} (${selectedVehicle?.plate || ''}).`}
        options={VEHICLE_STATUS_DIALOG_OPTIONS}
        showReason
      />
    </Stack>
  );
}

// ----------------------------------------------------------------------

function VehicleRow({ vehicle, onMaintenanceChange, onToggleMarket, onOpenStatusDialog }) {
  const maintenance = vehicle?.maintenance || {};

  const offMarket = Boolean(maintenance.offMarket);

  const serviceProgress = getServiceProgress(maintenance);

  return (
    <Grid container spacing={2} alignItems="center" sx={{ p: 2.5 }}>
      {/* VEHICLE */}

      <Grid xs={12} md={3.5}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            component="img"
            src={vehicle?.image}
            alt={`${vehicle?.make} ${vehicle?.model}`}
            sx={{
              width: 90,
              height: 70,
              borderRadius: 1.5,
              objectFit: 'cover',
              bgcolor: 'background.neutral',
              flexShrink: 0,
            }}
          />

          <Box sx={{ minWidth: 0 }}>
            <Box sx={{ typography: 'subtitle2' }}>
              {vehicle?.make} {vehicle?.model}
            </Box>

            <Box
              sx={{
                typography: 'caption',
                color: 'text.secondary',
              }}
            >
              {vehicle?.plate} · {vehicle?.year} · {formatStatus(vehicle?.category)}
            </Box>

            <Stack direction="row" spacing={0.5} sx={{ mt: 0.75 }} flexWrap="wrap" rowGap={0.5}>
              <Label variant="soft" color={VEHICLE_STATUS_COLOR[vehicle?.status] || 'default'}>
                {formatStatus(vehicle?.status)}
              </Label>

              {offMarket && (
                <Label variant="soft" color="warning">
                  Off market
                </Label>
              )}
            </Stack>
          </Box>
        </Stack>
      </Grid>

      {/* MAINTENANCE STATUS */}

      <Grid xs={12} sm={6} md={2.5}>
        <TextField
          select
          fullWidth
          size="small"
          label="Maintenance Status"
          value={maintenance.status || MAINTENANCE_STATUS.OPERATIONAL}
          onChange={(event) => onMaintenanceChange(vehicle._id, event.target.value)}
        >
          {MAINTENANCE_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
          <Label variant="soft" color={MAINTENANCE_STATUS_COLOR[maintenance.status] || 'default'}>
            {formatStatus(maintenance.status)}
          </Label>

          <Box
            sx={{
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            {(maintenance.odometerKm || 0).toLocaleString('en-GB')} km
          </Box>
        </Stack>
      </Grid>

      {/* SERVICE SCHEDULE */}

      <Grid xs={12} sm={6} md={3}>
        <Box
          sx={{
            typography: 'caption',
            color: 'text.secondary',
          }}
        >
          Service interval
        </Box>

        <LinearProgress
          variant="determinate"
          value={serviceProgress}
          color={serviceProgress >= 90 ? 'error' : serviceProgress >= 70 ? 'warning' : 'success'}
          sx={{
            mt: 0.75,
            height: 6,
            borderRadius: 5,
          }}
        />

        <Stack direction="row" justifyContent="space-between" sx={{ mt: 0.75 }}>
          <Box
            sx={{
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            Last: {maintenance.lastServiceAt ? fDisplayDate(maintenance.lastServiceAt) : 'N/A'}
          </Box>

          <Box
            sx={{
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            Due: {maintenance.nextServiceDue ? fDisplayDate(maintenance.nextServiceDue) : 'N/A'}
          </Box>
        </Stack>

        {maintenance.notes && (
          <Box
            sx={{
              mt: 0.75,
              typography: 'caption',
              color: 'text.secondary',
            }}
          >
            {maintenance.notes}
          </Box>
        )}
      </Grid>

      {/* ACTIONS */}

      <Grid xs={12} md={3}>
        <Stack
          direction="row"
          spacing={0.75}
          flexWrap="wrap"
          rowGap={0.75}
          justifyContent={{
            xs: 'flex-start',
            md: 'flex-end',
          }}
        >
          <Button
            size="small"
            variant={offMarket ? 'contained' : 'outlined'}
            color="warning"
            onClick={() => onToggleMarket(vehicle._id)}
            startIcon={<Iconify icon={offMarket ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />}
          >
            {offMarket ? 'Return to Market' : 'Take Off Market'}
          </Button>

          <Button size="small" variant="outlined" color="inherit" onClick={() => onOpenStatusDialog(vehicle)} startIcon={<Iconify icon="solar:shield-warning-bold" />}>
            Status
          </Button>
        </Stack>

        {maintenance.offMarketReason && (
          <Box
            sx={{
              mt: 1,
              typography: 'caption',
              color: 'warning.main',
              textAlign: {
                xs: 'left',
                md: 'right',
              },
            }}
          >
            {maintenance.offMarketReason}
            {maintenance.offMarketSince ? ` · since ${fDisplayDate(maintenance.offMarketSince)}` : ''}
          </Box>
        )}
      </Grid>
    </Grid>
  );
}

VehicleRow.propTypes = {
  vehicle: PropTypes.object.isRequired,
  onMaintenanceChange: PropTypes.func.isRequired,
  onToggleMarket: PropTypes.func.isRequired,
  onOpenStatusDialog: PropTypes.func.isRequired,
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
// SERVICE INTERVAL PROGRESS
// ----------------------------------------------------------------------

function getServiceProgress(maintenance) {
  const last = maintenance?.lastServiceAt ? new Date(maintenance.lastServiceAt).getTime() : null;

  const due = maintenance?.nextServiceDue ? new Date(maintenance.nextServiceDue).getTime() : null;

  if (!last || !due || due <= last) {
    return 0;
  }

  const elapsed = Date.now() - last;

  return Math.min(Math.max(Math.round((elapsed / (due - last)) * 100), 0), 100);
}

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversFleetTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
