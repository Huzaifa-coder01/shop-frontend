import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { fDisplayDateTime } from 'src/utils/format-time';

import { INCIDENT_SEVERITY_COLOR, INCIDENT_STATUS_COLOR, INCIDENT_TYPE_COLOR } from '../../drivers-view/drivers-config';

import { INCIDENT_STATUS, INCIDENT_TYPE } from '../../drivers-view/mocks/mock-data';

// ----------------------------------------------------------------------
// TYPE ICONS
// ----------------------------------------------------------------------

const TYPE_ICON = {
  [INCIDENT_TYPE.ACCIDENT]: 'solar:danger-triangle-bold',
  [INCIDENT_TYPE.DAMAGE]: 'solar:hammer-bold',
  [INCIDENT_TYPE.SOS]: 'solar:siren-rounded-bold',
  [INCIDENT_TYPE.BREAKDOWN]: 'solar:wrench-bold',
};

// ----------------------------------------------------------------------
// FILTER OPTIONS
// ----------------------------------------------------------------------

const TYPE_OPTIONS = [
  { value: 'all', label: 'All Types' },
  { value: INCIDENT_TYPE.ACCIDENT, label: 'Accident' },
  { value: INCIDENT_TYPE.DAMAGE, label: 'Damage' },
  { value: INCIDENT_TYPE.SOS, label: 'SOS' },
  { value: INCIDENT_TYPE.BREAKDOWN, label: 'Breakdown' },
];

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: INCIDENT_STATUS.OPEN, label: 'Open' },
  { value: INCIDENT_STATUS.INVESTIGATING, label: 'Investigating' },
  { value: INCIDENT_STATUS.RESOLVED, label: 'Resolved' },
  { value: INCIDENT_STATUS.CLOSED, label: 'Closed' },
];

// ----------------------------------------------------------------------

export function DriversIncidentsTab({ owner }) {
  const incidents = useMemo(() => owner?.incidents || [], [owner]);

  const [typeFilter, setTypeFilter] = useState('all');

  const [statusFilter, setStatusFilter] = useState('all');

  const visible = useMemo(
    () => incidents.filter((incident) => (typeFilter === 'all' || incident.type === typeFilter) && (statusFilter === 'all' || incident.status === statusFilter)),
    [incidents, typeFilter, statusFilter]
  );

  const open = incidents.filter((incident) => incident.status === INCIDENT_STATUS.OPEN || incident.status === INCIDENT_STATUS.INVESTIGATING).length;

  const sos = incidents.filter((incident) => incident.type === INCIDENT_TYPE.SOS).length;

  const accidents = incidents.filter((incident) => incident.type === INCIDENT_TYPE.ACCIDENT).length;

  const totalCost = incidents.reduce((sum, incident) => sum + (incident.estimatedCost || 0), 0);

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* SUMMARY */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Open Incidents" value={open} icon="solar:danger-circle-bold" color="error" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Accidents" value={accidents} icon="solar:danger-triangle-bold" color="warning" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="SOS Events" value={sos} icon="solar:siren-rounded-bold" color="error" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Estimated Cost" value={`£${totalCost.toLocaleString('en-GB')}`} icon="solar:wallet-money-bold" color="info" />
        </Grid>
      </Grid>

      {/* ============================================================ */}
      {/* INCIDENT LOG */}
      {/* ============================================================ */}

      <Card>
        <CardHeader
          title="Incident Log"
          subheader={`${visible.length} of ${incidents.length} incident(s) shown`}
          action={
            <Stack direction="row" spacing={1.5}>
              <TextField select size="small" label="Type" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} sx={{ minWidth: 150 }}>
                {TYPE_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField select size="small" label="Status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} sx={{ minWidth: 160 }}>
                {STATUS_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          }
        />

        <Stack divider={<Divider />}>
          {visible.length === 0 ? (
            <Box
              sx={{
                p: 8,
                textAlign: 'center',
                color: 'text.disabled',
              }}
            >
              <Iconify icon="solar:shield-check-bold" width={48} sx={{ mb: 1 }} />

              <Box sx={{ typography: 'h6' }}>No incidents to show</Box>

              <Box sx={{ typography: 'body2', mt: 0.5 }}>{incidents.length === 0 ? 'Nothing has been reported for this account.' : 'No incidents match the current filters.'}</Box>
            </Box>
          ) : (
            visible.map((incident) => <IncidentRow key={incident._id} incident={incident} />)
          )}
        </Stack>
      </Card>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function IncidentRow({ incident }) {
  const color = INCIDENT_TYPE_COLOR[incident.type] || 'default';

  return (
    <Box sx={{ p: 2.5 }}>
      <Grid container spacing={2}>
        {/* TYPE + REFERENCE */}

        <Grid xs={12} md={4}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: `${color}.lighter`,
                color: `${color}.main`,
                flexShrink: 0,
              }}
            >
              <Iconify icon={TYPE_ICON[incident.type] || 'solar:danger-triangle-bold'} width={24} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ typography: 'subtitle2' }}>{incident.reference}</Box>

              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.secondary',
                }}
              >
                {incident.reportedAt ? fDisplayDateTime(incident.reportedAt) : 'N/A'}
              </Box>

              <Stack direction="row" spacing={0.5} sx={{ mt: 0.75 }} flexWrap="wrap" rowGap={0.5}>
                <Label variant="soft" color={INCIDENT_TYPE_COLOR[incident.type] || 'default'}>
                  {formatStatus(incident.type)}
                </Label>

                <Label variant="soft" color={INCIDENT_SEVERITY_COLOR[incident.severity] || 'default'}>
                  {formatStatus(incident.severity)}
                </Label>

                <Label variant="soft" color={INCIDENT_STATUS_COLOR[incident.status] || 'default'}>
                  {formatStatus(incident.status)}
                </Label>
              </Stack>
            </Box>
          </Stack>
        </Grid>

        {/* DETAIL */}

        <Grid xs={12} md={5}>
          <Box sx={{ typography: 'body2' }}>{incident.description}</Box>

          <Stack
            direction="row"
            spacing={2}
            flexWrap="wrap"
            rowGap={0.5}
            sx={{
              mt: 1,
              typography: 'caption',
              color: 'text.secondary',
            }}
          >
            <span>Driver: {incident.driverName || 'N/A'}</span>

            <span>Vehicle: {incident.vehiclePlate || 'N/A'}</span>

            {incident.tripReference && <span>Trip: {incident.tripReference}</span>}
          </Stack>

          <Stack
            direction="row"
            spacing={2}
            flexWrap="wrap"
            rowGap={0.5}
            sx={{
              mt: 0.5,
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            <span>Location: {incident.location || 'N/A'}</span>

            <span>Reported by: {incident.reportedBy || 'N/A'}</span>
          </Stack>

          {incident.resolution && (
            <Box
              sx={{
                mt: 1.5,
                p: 1.5,
                borderRadius: 1,
                bgcolor: 'success.lighter',
                color: 'success.dark',
                typography: 'caption',
              }}
            >
              {incident.resolution}
              {incident.resolvedAt ? ` · resolved ${fDisplayDateTime(incident.resolvedAt)}` : ''}
            </Box>
          )}
        </Grid>

        {/* COST + ACTIONS */}

        <Grid xs={12} md={3}>
          <Stack
            spacing={1}
            alignItems={{
              xs: 'flex-start',
              md: 'flex-end',
            }}
          >
            <Box>
              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.secondary',
                  textAlign: {
                    xs: 'left',
                    md: 'right',
                  },
                }}
              >
                Estimated cost
              </Box>

              <Box
                sx={{
                  typography: 'h6',
                  textAlign: {
                    xs: 'left',
                    md: 'right',
                  },
                }}
              >
                £{(incident.estimatedCost || 0).toLocaleString('en-GB')}
              </Box>

              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.disabled',
                  textAlign: {
                    xs: 'left',
                    md: 'right',
                  },
                }}
              >
                {incident.insuranceClaim || 'No claim'}
              </Box>
            </Box>

            <Stack direction="row" spacing={0.75} flexWrap="wrap" rowGap={0.75}>
              <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:eye-bold" />}>
                Open Case
              </Button>

              {(incident.status === INCIDENT_STATUS.OPEN || incident.status === INCIDENT_STATUS.INVESTIGATING) && (
                <Button size="small" variant="contained" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />}>
                  Resolve
                </Button>
              )}
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

IncidentRow.propTypes = {
  incident: PropTypes.object.isRequired,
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

DriversIncidentsTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
