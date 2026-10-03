import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

import { varAlpha } from 'src/theme/styles';
import { fDisplayDate } from 'src/utils/format-time';

import { FlagIcon, Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { STATUS_COLOR, fUsd, getDriverCoverage, getEffectiveCityStatus, getStatusReason } from '../../cities-view/cities-config';
import { getReadiness } from '../../cities-view/mocks/mock-cities';

// ----------------------------------------------------------------------

function Meta({ label, value }) {
  return (
    <Box>
      <Box sx={{ typography: 'caption', color: 'text.disabled' }}>{label}</Box>
      <Box sx={{ typography: 'subtitle2', mt: 0.25 }}>{value}</Box>
    </Box>
  );
}

Meta.propTypes = { label: PropTypes.string, value: PropTypes.node };

// ----------------------------------------------------------------------

export function CityDetailHeader({ city, country, onEdit, onLaunch, onPause }) {
  const status = getEffectiveCityStatus(city, country);
  const reason = getStatusReason(city, country);
  const readiness = getReadiness(city);
  const countryBlocked = country && country.status !== 'Live';

  return (
    <Card
      sx={{
        p: 3,
        mb: 3,
        backgroundImage: (theme) =>
          `linear-gradient(135deg, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.12)} 0%, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.02)} 45%, ${theme.vars.palette.background.paper} 100%)`,
      }}
    >
      <Stack direction="row" flexWrap="wrap" alignItems="center" rowGap={2.5} columnGap={3}>
        <Box
          sx={{
            width: 64,
            height: 64,
            flexShrink: 0,
            display: 'flex',
            borderRadius: 2,
            alignItems: 'center',
            justifyContent: 'center',
            // A solid `lighter` tile, not an alpha tint: the tint takes the
            // colour of whatever is behind it, so in dark mode it went dark
            // and swallowed the icon. `lighter` stays pale in both themes,
            // and `main` reads against it whichever primary preset is set —
            // the blue preset's main is near-black. Same pairing as AppKpiCard.
            color: 'primary.main',
            bgcolor: 'primary.lighter',
          }}
        >
          <Iconify icon="solar:city-bold" width={32} />
        </Box>

        <Stack spacing={1} sx={{ minWidth: 0, flex: '1 1 300px' }}>
          <Box sx={{ typography: 'h6' }}>{city.name}</Box>

          <Stack direction="row" spacing={2.5} flexWrap="wrap" sx={{ color: 'text.secondary', typography: 'body2' }}>
            <Stack direction="row" spacing={0.75} alignItems="center">
              {country?.code && <FlagIcon code={country.code} />}
              <span>{country?.name}</span>
            </Stack>

            <Stack direction="row" spacing={0.5} alignItems="center">
              <Iconify icon="solar:map-point-bold" width={16} />
              <span>{city.region || '—'}</span>
            </Stack>

            <Stack direction="row" spacing={0.5} alignItems="center">
              <Iconify icon="solar:clock-circle-bold" width={16} />
              <span>{city.timezone}</span>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Label variant="soft" color={STATUS_COLOR[status] || 'default'}>
              {status}
            </Label>

            <Label variant="soft" color={readiness === 100 ? 'success' : 'warning'}>
              {readiness}% ready
            </Label>

            <Label variant="soft" color="info">
              {city.zones?.length ?? 0} zones
            </Label>

            {reason && (
              <Label variant="soft" color="warning">
                {reason}
              </Label>
            )}
          </Stack>
        </Stack>

        <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />

        <Stack direction="row" spacing={4}>
          <Meta label="GMV" value={fUsd(city.performance?.gmv)} />
          <Meta label="Driver coverage" value={`${getDriverCoverage(city)}%`} />
          <Meta label="Launched" value={city.launchedAt ? fDisplayDate(city.launchedAt) : 'Not launched'} />
        </Stack>
      </Stack>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 3 }}>
        <Button variant="contained" startIcon={<Iconify icon="solar:pen-bold" width={18} />} onClick={onEdit}>
          Edit city
        </Button>

        {status !== 'Live' && (
          <Button variant="outlined" color="success" startIcon={<Iconify icon="solar:rocket-bold" width={18} />} disabled={countryBlocked} onClick={onLaunch}>
            {city.status === 'Paused' ? 'Resume city' : 'Launch city'}
          </Button>
        )}

        {status === 'Live' && (
          <Button variant="outlined" color="warning" startIcon={<Iconify icon="solar:pause-circle-bold" width={18} />} onClick={onPause}>
            Pause city
          </Button>
        )}

        {countryBlocked && (
          <Box sx={{ typography: 'body2', color: 'text.secondary', alignSelf: 'center' }}>
            {country.name} is {country.status.toLowerCase()} — launch the country first.
          </Box>
        )}
      </Stack>
    </Card>
  );
}

CityDetailHeader.propTypes = {
  city: PropTypes.object.isRequired,
  country: PropTypes.object,
  onEdit: PropTypes.func.isRequired,
  onLaunch: PropTypes.func.isRequired,
  onPause: PropTypes.func.isRequired,
};
