import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

const formatValue = (item) => {
  // `display` wins for values that can't be expressed as a number, e.g. "1h 30m"
  if (item.display != null) return item.display;
  if (item.format === 'currency') return formatCurrency(item.total);
  if (item.format === 'percent') return `${item.total}%`;
  return formatNumber(item.total);
};

// ----------------------------------------------------------------------

export function AppKpiCard({ item }) {
  const isPositive = item.percent >= 0;
  // Counts with no period-over-period figure simply omit the trend chip
  const hasTrend = item.percent != null;

  // `href` is optional. Given one, the whole card becomes the way through
  // to the module the number comes from; without one it renders exactly
  // as it always has, which is how every other module still uses it.
  const isLinked = !!item.href;

  const card = (
    <Card
      {...(isLinked && { component: RouterLink, href: item.href })}
      sx={{
        height: '100%',
        p: 2.5,
        ...(isLinked && {
          display: 'block',
          textDecoration: 'none',
          color: 'inherit',
          transition: (theme) => theme.transitions.create(['box-shadow', 'transform'], { duration: theme.transitions.duration.shorter }),
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: (theme) => theme.customShadows?.z16,
          },
          '&:hover .kpi-go': { opacity: 1 },
        }),
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="body2" color="text.secondary">
            {item.title}
          </Typography>

          <Typography variant="h4" sx={{ mt: 1 }}>
            {formatValue(item)}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
            {hasTrend && (
              <Chip
                size="small"
                icon={<Iconify icon={isPositive ? 'eva:trending-up-fill' : 'eva:trending-down-fill'} />}
                label={`${isPositive ? '+' : ''}${item.percent}%`}
                color={isPositive ? 'success' : 'error'}
                variant="soft"
              />
            )}

            {/* Names the destination, so the card says where it leads */}
            {isLinked && item.moduleLabel && (
              <Typography className="kpi-go" variant="caption" color="text.secondary" sx={{ opacity: 0, transition: (theme) => theme.transitions.create('opacity') }}>
                {item.moduleLabel} →
              </Typography>
            )}
          </Stack>
        </Box>

        <Box
          sx={{
            width: 44,
            height: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 1.5,
            bgcolor: `${item.color}.lighter`,
            color: `${item.color}.main`,
          }}
        >
          <Iconify icon={item.icon} width={24} />
        </Box>
      </Stack>
    </Card>
  );

  if (!isLinked) return card;

  return (
    <Tooltip title={item.moduleLabel ? `Open ${item.moduleLabel}` : 'Open module'} placement="top" arrow>
      {card}
    </Tooltip>
  );
}
