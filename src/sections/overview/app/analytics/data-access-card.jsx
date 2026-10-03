import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { fShortenNumber } from 'src/utils/format-number';
import { fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { AppModuleLink } from '../app-module-link';
import { DATA_ACCESS } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------
// Two ways out of the platform: a file you download, or an API you read
// from. The API is read-only by design, which is worth stating on the
// card rather than leaving to documentation.
// ----------------------------------------------------------------------

const fGb = (value) => (value >= 1024 ? `${(value / 1024).toFixed(1)} TB` : `${value} GB`);

export function DataAccessCard({ sx, ...other }) {
  const { exports: dataExports, api } = DATA_ACCESS;

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Data Export & Analytics API"
        subheader="Everything on this dashboard is available as a file or over the API"
        action={<AppModuleLink href={paths.superAdminDashboard.backups} label="Backups" />}
      />

      <Stack spacing={2} sx={{ p: 3 }}>
        {dataExports.map((item) => (
          <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
              <Box sx={{ color: 'info.main', display: 'inline-flex' }}>
                <Iconify icon="solar:export-bold" width={20} />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle2" noWrap>
                  {item.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                  {item.format} · {fGb(item.sizeGb)}
                </Typography>
              </Box>
            </Stack>

            <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
              {fToNow(item.lastRunAt)}
            </Typography>
          </Stack>
        ))}
      </Stack>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Box sx={{ p: 3 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="subtitle2">Analytics API</Typography>

          {api.readOnly && (
            <Label variant="soft" color="success" startIcon={<Iconify icon="solar:lock-bold" />}>
              Read only
            </Label>
          )}
        </Stack>

        <Box
          sx={{
            p: 1.5,
            mb: 2,
            borderRadius: 1,
            bgcolor: 'background.neutral',
            typography: 'caption',
            fontFamily: 'monospace',
            wordBreak: 'break-all',
          }}
        >
          {api.baseUrl}
        </Box>

        <Stack direction="row" spacing={4} sx={{ mb: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              Calls this month
            </Typography>
            <Typography variant="subtitle1">{fShortenNumber(api.callsMonth)}</Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              Keys issued
            </Typography>
            <Typography variant="subtitle1">{api.keysIssued}</Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              Rate limit
            </Typography>
            <Typography variant="subtitle1">{api.rateLimit}</Typography>
          </Box>
        </Stack>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          Who is reading it
        </Typography>

        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
          {api.consumers.map((consumer) => (
            <Label key={consumer} variant="soft" color="default">
              {consumer}
            </Label>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
