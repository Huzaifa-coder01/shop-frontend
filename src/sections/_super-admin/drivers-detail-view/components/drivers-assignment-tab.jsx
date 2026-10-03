import { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { varAlpha } from 'src/theme/styles';
import { fDisplayDateTime } from 'src/utils/format-time';

import { ASSIGNMENT_MODE_META } from '../../drivers-view/drivers-config';

import { ASSIGNMENT_RULE } from '../../drivers-view/mocks/mock-data';

// ----------------------------------------------------------------------

const MODES = [ASSIGNMENT_RULE.MANUAL, ASSIGNMENT_RULE.NEAREST, ASSIGNMENT_RULE.ROUND_ROBIN];

// ----------------------------------------------------------------------

export function DriversAssignmentTab({ owner }) {
  const [assignment, setAssignment] = useState(
    owner?.assignment || {
      mode: ASSIGNMENT_RULE.MANUAL,
      searchRadiusKm: 5,
      maxAssignmentAttempts: 3,
      reassignAfterSeconds: 20,
      allowDriverChoice: true,
      prioritiseHighRating: false,
      minimumDriverRating: 4,
      roundRobinResetHours: 24,
    }
  );

  const handleChange = (key, value) => {
    setAssignment((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const activeMeta = ASSIGNMENT_MODE_META[assignment.mode];

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* MODE SELECTION */}
      {/* ============================================================ */}

      <Card>
        <CardHeader title="Driver Assignment Rule" subheader="Choose how trip requests are handed to the drivers on this account" />

        <Grid container spacing={2} sx={{ p: 3 }}>
          {MODES.map((mode) => {
            const meta = ASSIGNMENT_MODE_META[mode];

            const selected = assignment.mode === mode;

            return (
              <Grid key={mode} xs={12} md={4}>
                <Card
                  variant="outlined"
                  onClick={() => handleChange('mode', mode)}
                  sx={{
                    p: 2.5,
                    height: '100%',
                    cursor: 'pointer',
                    border: (theme) => `solid 1.5px ${selected ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
                    bgcolor: (theme) => (selected ? varAlpha(theme.vars.palette.primary.mainChannel, 0.08) : 'transparent'),
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: `${meta.color}.dark`,
                        bgcolor: (theme) => varAlpha(theme.vars.palette[meta.color].mainChannel, 0.16),
                        flexShrink: 0,
                      }}
                    >
                      <Iconify icon={meta.icon} width={24} />
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ typography: 'subtitle1' }}>{meta.label}</Box>

                      {selected && (
                        <Label variant="soft" color="primary">
                          Active rule
                        </Label>
                      )}
                    </Box>

                    {selected && <Iconify icon="solar:check-circle-bold" width={20} sx={{ color: 'primary.main', flexShrink: 0 }} />}
                  </Stack>

                  <Box
                    sx={{
                      typography: 'body2',
                      color: 'text.secondary',
                    }}
                  >
                    {meta.description}
                  </Box>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Card>

      {/* ============================================================ */}
      {/* RULE SETTINGS */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        <Grid xs={12} md={7}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title={`${activeMeta?.label} Settings`} subheader="Tune how the rule behaves for this owner / driver account" />

            <Stack spacing={3} sx={{ p: 3 }}>
              {/* SEARCH RADIUS — nearest only */}

              {assignment.mode === ASSIGNMENT_RULE.NEAREST && (
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Box sx={{ typography: 'body2' }}>Search radius</Box>

                    <Box sx={{ typography: 'subtitle2' }}>{assignment.searchRadiusKm} km</Box>
                  </Stack>

                  <Slider value={assignment.searchRadiusKm} min={1} max={20} step={1} valueLabelDisplay="auto" onChange={(event, value) => handleChange('searchRadiusKm', value)} />

                  <Box
                    sx={{
                      typography: 'caption',
                      color: 'text.secondary',
                    }}
                  >
                    Only drivers inside this radius are offered the trip.
                  </Box>
                </Box>
              )}

              {/* ROUND ROBIN RESET */}

              {assignment.mode === ASSIGNMENT_RULE.ROUND_ROBIN && (
                <TextField
                  select
                  fullWidth
                  label="Rotation reset window"
                  value={assignment.roundRobinResetHours}
                  onChange={(event) => handleChange('roundRobinResetHours', Number(event.target.value))}
                  helperText="How often the rotation queue starts again from the top."
                >
                  {[6, 12, 24, 48].map((hours) => (
                    <MenuItem key={hours} value={hours}>
                      Every {hours} hours
                    </MenuItem>
                  ))}
                </TextField>
              )}

              {/* MANUAL NOTE */}

              {assignment.mode === ASSIGNMENT_RULE.MANUAL && (
                <Stack
                  direction="row"
                  spacing={1.5}
                  alignItems="center"
                  sx={{
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: 'background.neutral',
                    color: 'text.secondary',
                  }}
                >
                  <Iconify icon="solar:info-circle-bold" width={22} />

                  <Box sx={{ typography: 'body2' }}>Every trip request lands in the dispatcher queue and waits for a person to pick the driver.</Box>
                </Stack>
              )}

              <TextField
                fullWidth
                type="number"
                label="Maximum assignment attempts"
                value={assignment.maxAssignmentAttempts}
                onChange={(event) => handleChange('maxAssignmentAttempts', Number(event.target.value))}
                helperText="How many drivers the trip is offered to before it is escalated."
              />

              <TextField
                fullWidth
                type="number"
                label="Reassign after (seconds)"
                value={assignment.reassignAfterSeconds}
                onChange={(event) => handleChange('reassignAfterSeconds', Number(event.target.value))}
                helperText="Time a driver has to accept before the trip moves on."
              />

              <TextField
                fullWidth
                type="number"
                inputProps={{ step: 0.1, min: 0, max: 5 }}
                label="Minimum driver rating"
                value={assignment.minimumDriverRating}
                onChange={(event) => handleChange('minimumDriverRating', Number(event.target.value))}
                helperText="Drivers below this rating are skipped by automatic assignment."
              />

              <Divider />

              <ToggleRow
                label="Allow drivers to decline without penalty"
                description="Declined trips do not count against the acceptance rate."
                checked={Boolean(assignment.allowDriverChoice)}
                onChange={() => handleChange('allowDriverChoice', !assignment.allowDriverChoice)}
              />

              <ToggleRow
                label="Prioritise higher rated drivers"
                description="Ties are broken in favour of the better rated driver."
                checked={Boolean(assignment.prioritiseHighRating)}
                onChange={() => handleChange('prioritiseHighRating', !assignment.prioritiseHighRating)}
              />

              <Stack direction="row" spacing={1} justifyContent="flex-end">
                <Button variant="outlined" color="inherit">
                  Reset
                </Button>

                <Button variant="contained" startIcon={<Iconify icon="solar:diskette-bold" />}>
                  Save Rules
                </Button>
              </Stack>
            </Stack>
          </Card>
        </Grid>

        {/* SUMMARY */}

        <Grid xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title="Current Configuration" subheader="What dispatch will do with the next trip request" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <SummaryRow
                label="Rule"
                value={
                  <Label variant="soft" color={activeMeta?.color || 'default'}>
                    {activeMeta?.label}
                  </Label>
                }
              />

              <SummaryRow label="Search radius" value={assignment.mode === ASSIGNMENT_RULE.NEAREST ? `${assignment.searchRadiusKm} km` : 'Not used'} />

              <SummaryRow label="Rotation reset" value={assignment.mode === ASSIGNMENT_RULE.ROUND_ROBIN ? `Every ${assignment.roundRobinResetHours} hours` : 'Not used'} />

              <SummaryRow label="Assignment attempts" value={assignment.maxAssignmentAttempts} />

              <SummaryRow label="Reassign after" value={`${assignment.reassignAfterSeconds}s`} />

              <SummaryRow label="Minimum rating" value={`${Number(assignment.minimumDriverRating).toFixed(1)} / 5`} />

              <SummaryRow label="Penalty-free declines" value={assignment.allowDriverChoice ? 'On' : 'Off'} />

              <SummaryRow label="Rating priority" value={assignment.prioritiseHighRating ? 'On' : 'Off'} />

              <Divider />

              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.disabled',
                }}
              >
                Last updated {owner?.assignment?.lastUpdatedAt ? fDisplayDateTime(owner.assignment.lastUpdatedAt) : 'N/A'}
                {owner?.assignment?.lastUpdatedBy ? ` by ${owner.assignment.lastUpdatedBy}` : ''}
              </Box>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      <Box sx={{ minWidth: 0 }}>
        <Box sx={{ typography: 'subtitle2' }}>{label}</Box>

        <Box
          sx={{
            typography: 'caption',
            color: 'text.secondary',
          }}
        >
          {description}
        </Box>
      </Box>

      <Switch checked={checked} onChange={onChange} />
    </Stack>
  );
}

ToggleRow.propTypes = {
  label: PropTypes.string.isRequired,
  description: PropTypes.string,
  checked: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
};

// ----------------------------------------------------------------------

function SummaryRow({ label, value }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      <Box
        sx={{
          typography: 'body2',
          color: 'text.secondary',
        }}
      >
        {label}
      </Box>

      <Box sx={{ typography: 'subtitle2', textAlign: 'right' }}>{value}</Box>
    </Stack>
  );
}

SummaryRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

DriversAssignmentTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
