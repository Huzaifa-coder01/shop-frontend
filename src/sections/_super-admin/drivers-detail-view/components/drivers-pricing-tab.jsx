import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { fDisplayDate } from 'src/utils/format-time';

import { PRICING_REVIEW_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { CATEGORY_PRICING_RULES, getCategoryRule, getPricingBreaches } from '../../drivers-view/mocks/mock-data';

// ----------------------------------------------------------------------

export function DriversPricingTab({ owner }) {
  const vehicles = owner?.vehicles || [];

  const flagged = vehicles.filter((vehicle) => getPricingBreaches(vehicle).length > 0);

  const pendingReview = vehicles.filter((vehicle) => vehicle?.pricing?.reviewStatus === 'pending' || vehicle?.pricing?.reviewStatus === 'flagged');

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* SUMMARY */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        <Grid xs={12} sm={4}>
          <SummaryTile label="Vehicles Priced" value={vehicles.length} icon="solar:tag-price-bold" color="primary" />
        </Grid>

        <Grid xs={12} sm={4}>
          <SummaryTile label="Awaiting Pricing Review" value={pendingReview.length} icon="solar:clipboard-list-bold" color="warning" />
        </Grid>

        <Grid xs={12} sm={4}>
          <SummaryTile label="Outside Category Rules" value={flagged.length} icon="solar:danger-triangle-bold" color="error" />
        </Grid>
      </Grid>

      {/* ============================================================ */}
      {/* VEHICLE PRICING REVIEW */}
      {/* ============================================================ */}

      <Card>
        <CardHeader title="Vehicle Pricing Review" subheader="Fares are checked against the platform rule for each vehicle category" />

        <Stack divider={<Divider />}>
          {vehicles.length === 0 ? (
            <Box
              sx={{
                py: 8,
                textAlign: 'center',
                color: 'text.disabled',
              }}
            >
              No vehicles to price.
            </Box>
          ) : (
            vehicles.map((vehicle) => <PricingRow key={vehicle._id} vehicle={vehicle} />)
          )}
        </Stack>
      </Card>

      {/* ============================================================ */}
      {/* CATEGORY RULES */}
      {/* ============================================================ */}

      <Card>
        <CardHeader title="Category Pricing Rules" subheader="Platform-wide bands every vehicle in the category must price within" />

        <Scrollbar>
          <Table sx={{ minWidth: 900 }}>
            <TableHead>
              <TableRow>
                <TableCell>Category</TableCell>
                <TableCell align="center">Seats</TableCell>
                <TableCell align="center">Base Fare</TableCell>
                <TableCell align="center">Per km</TableCell>
                <TableCell align="center">Per minute</TableCell>
                <TableCell align="center">Minimum Fare</TableCell>
                <TableCell align="center">Max Surge</TableCell>
                <TableCell align="center">Commission</TableCell>
                <TableCell align="center">Max Age</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {CATEGORY_PRICING_RULES.map((rule) => (
                <TableRow key={rule._id} hover>
                  <TableCell>
                    <Box sx={{ typography: 'subtitle2' }}>{rule.label}</Box>
                  </TableCell>

                  <TableCell align="center">{rule.seats}</TableCell>

                  <TableCell align="center">{formatBand(rule.baseFare)}</TableCell>

                  <TableCell align="center">{formatBand(rule.perKm)}</TableCell>

                  <TableCell align="center">{formatBand(rule.perMinute)}</TableCell>

                  <TableCell align="center">{formatBand(rule.minimumFare)}</TableCell>

                  <TableCell align="center">{rule.maxSurge.toFixed(1)}x</TableCell>

                  <TableCell align="center">{rule.commissionRate}%</TableCell>

                  <TableCell align="center">{rule.maxVehicleAge} yrs</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Scrollbar>

        <Stack direction="row" spacing={1} sx={{ p: 2.5 }} justifyContent="flex-end">
          <Button variant="outlined" startIcon={<Iconify icon="solar:pen-bold" />}>
            Edit Category Rules
          </Button>
        </Stack>
      </Card>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function PricingRow({ vehicle }) {
  const pricing = vehicle?.pricing || {};

  const rule = getCategoryRule(vehicle?.category);

  const breaches = getPricingBreaches(vehicle);

  const breachKeys = breaches.map((breach) => breach.key);

  return (
    <Box sx={{ p: 2.5 }}>
      <Grid container spacing={2} alignItems="center">
        {/* VEHICLE */}

        <Grid xs={12} md={3}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              component="img"
              src={vehicle?.image}
              alt={`${vehicle?.make} ${vehicle?.model}`}
              sx={{
                width: 72,
                height: 56,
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
                {vehicle?.plate} · {rule?.label || formatStatus(vehicle?.category)}
              </Box>

              <Box sx={{ mt: 0.75 }}>
                <Label variant="soft" color={PRICING_REVIEW_STATUS_COLOR[pricing.reviewStatus] || 'default'}>
                  {formatStatus(pricing.reviewStatus)}
                </Label>
              </Box>
            </Box>
          </Stack>
        </Grid>

        {/* FARE COMPONENTS */}

        <Grid xs={12} md={6}>
          <Grid container spacing={1.5}>
            <Grid xs={6} sm={4}>
              <FareItem label="Base Fare" value={`£${(pricing.baseFare ?? 0).toFixed(2)}`} band={rule?.baseFare} breached={breachKeys.includes('baseFare')} />
            </Grid>

            <Grid xs={6} sm={4}>
              <FareItem label="Per km" value={`£${(pricing.perKm ?? 0).toFixed(2)}`} band={rule?.perKm} breached={breachKeys.includes('perKm')} />
            </Grid>

            <Grid xs={6} sm={4}>
              <FareItem label="Per minute" value={`£${(pricing.perMinute ?? 0).toFixed(2)}`} band={rule?.perMinute} breached={breachKeys.includes('perMinute')} />
            </Grid>

            <Grid xs={6} sm={4}>
              <FareItem label="Minimum Fare" value={`£${(pricing.minimumFare ?? 0).toFixed(2)}`} band={rule?.minimumFare} breached={breachKeys.includes('minimumFare')} />
            </Grid>

            <Grid xs={6} sm={4}>
              <FareItem label="Surge" value={`${(pricing.surgeMultiplier ?? 1).toFixed(1)}x`} band={rule ? { min: 1, max: rule.maxSurge } : null} breached={breachKeys.includes('surgeMultiplier')} />
            </Grid>

            <Grid xs={6} sm={4}>
              <FareItem label="Cancellation" value={`£${(pricing.cancellationFee ?? 0).toFixed(2)}`} />
            </Grid>
          </Grid>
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
            <Button size="small" variant="contained" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />}>
              Approve Pricing
            </Button>

            <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:pen-bold" />}>
              Adjust
            </Button>
          </Stack>

          <Box
            sx={{
              mt: 1,
              typography: 'caption',
              color: 'text.disabled',
              textAlign: {
                xs: 'left',
                md: 'right',
              },
            }}
          >
            {pricing.lastReviewedAt ? `Reviewed ${fDisplayDate(pricing.lastReviewedAt)} by ${pricing.reviewedBy}` : 'Never reviewed'}
          </Box>
        </Grid>
      </Grid>

      {/* BREACHES */}

      {breaches.length > 0 && (
        <Stack
          spacing={0.5}
          sx={{
            mt: 2,
            p: 1.5,
            borderRadius: 1,
            bgcolor: 'error.lighter',
            color: 'error.dark',
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Iconify icon="solar:danger-triangle-bold" width={20} />

            <Box sx={{ typography: 'subtitle2' }}>{breaches.length} value(s) outside the {rule?.label} rule</Box>
          </Stack>

          {breaches.map((breach) => (
            <Box
              key={breach.key}
              sx={{
                typography: 'caption',
                pl: 3.5,
              }}
            >
              {breach.label} is {breach.direction} the allowed band — {formatValue(breach.key, breach.value)} against {formatBand(breach.band, breach.key)}
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  );
}

PricingRow.propTypes = {
  vehicle: PropTypes.object.isRequired,
};

// ----------------------------------------------------------------------

function FareItem({ label, value, band, breached }) {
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
          color: breached ? 'error.main' : 'text.primary',
        }}
      >
        {value}
      </Box>

      {band && (
        <Box
          sx={{
            typography: 'caption',
            color: 'text.disabled',
          }}
        >
          {formatBand(band)}
        </Box>
      )}
    </Box>
  );
}

FareItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
  band: PropTypes.object,
  breached: PropTypes.bool,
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

function formatBand(band, key) {
  if (!band) return 'N/A';

  if (key === 'surgeMultiplier') {
    return `${band.min.toFixed(1)}x – ${band.max.toFixed(1)}x`;
  }

  return `£${band.min.toFixed(2)} – £${band.max.toFixed(2)}`;
}

function formatValue(key, value) {
  if (key === 'surgeMultiplier') {
    return `${value.toFixed(1)}x`;
  }

  return `£${value.toFixed(2)}`;
}

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversPricingTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
