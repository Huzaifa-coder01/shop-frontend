import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { fShortenNumber } from 'src/utils/format-number';

import { Label } from 'src/components/label';

import { AppModuleLink } from '../app-module-link';
import { CONVERSION_FUNNEL } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------
// Each bar is sized against the top of the funnel, and the drop-off
// between steps is what the reader is actually looking for — so that is
// labelled rather than left to be worked out.
// ----------------------------------------------------------------------

export function ConversionFunnelCard({ sx, ...other }) {
  const steps = CONVERSION_FUNNEL.steps;
  const top = steps[0]?.count ?? 0;
  const bottom = steps[steps.length - 1]?.count ?? 0;

  const conversion = top ? (bottom / top) * 100 : 0;
  const change = conversion - CONVERSION_FUNNEL.previousConversion;

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Funnel & Conversion"
        subheader="Search through to a confirmed booking"
        action={<AppModuleLink href={paths.superAdminDashboard.cities} label="Cities & Zones" />}
      />

      <Stack direction="row" spacing={4} sx={{ px: 3, pt: 3 }}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Search to booking
          </Typography>
          <Typography variant="h4">{conversion.toFixed(2)}%</Typography>
          <Typography variant="caption" color={change >= 0 ? 'success.main' : 'error.main'}>
            {change >= 0 ? '+' : ''}
            {change.toFixed(2)} pts vs last period
          </Typography>
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Bookings confirmed
          </Typography>
          <Typography variant="h4">{fShortenNumber(bottom)}</Typography>
          <Typography variant="caption" color="text.secondary">
            from {fShortenNumber(top)} searches
          </Typography>
        </Box>
      </Stack>

      <Stack spacing={2.5} sx={{ p: 3 }}>
        {steps.map((step, index) => {
          const share = top ? (step.count / top) * 100 : 0;
          const previous = index > 0 ? steps[index - 1].count : null;
          const dropOff = previous ? ((previous - step.count) / previous) * 100 : null;

          return (
            <Box key={step.label}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.75 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="body2">{step.label}</Typography>

                  {dropOff != null && (
                    <Tooltip title={`${fShortenNumber(previous - step.count)} dropped out at this step`}>
                      <Label variant="soft" color={dropOff > 50 ? 'error' : dropOff > 25 ? 'warning' : 'default'}>
                        −{dropOff.toFixed(0)}%
                      </Label>
                    </Tooltip>
                  )}
                </Stack>

                <Typography variant="subtitle2">{fShortenNumber(step.count)}</Typography>
              </Stack>

              <LinearProgress variant="determinate" value={share} color={index === steps.length - 1 ? 'success' : 'primary'} sx={{ height: 10, borderRadius: 1 }} />
            </Box>
          );
        })}
      </Stack>
    </Card>
  );
}
