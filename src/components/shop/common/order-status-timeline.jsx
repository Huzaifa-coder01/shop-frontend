import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { fShopDateTime } from 'src/utils/formatters';
import { STATUS_ICONS, STATUS_COLORS } from 'src/utils/constants';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const FLOW = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const STEP_LABELS = {
  Pending: 'Order placed',
  Processing: 'Confirmed & packing',
  Shipped: 'Shipped',
  Delivered: 'Delivered',
  Cancelled: 'Cancelled',
};

/**
 * Shows the full delivery journey: completed steps (with dates) and upcoming ones.
 */
export function OrderStatusTimeline({ order, sx }) {
  const events = Object.fromEntries(order.timeline.map((event) => [event.status, event]));
  const cancelled = order.status === 'Cancelled';
  const steps = cancelled ? [...order.timeline.map((e) => e.status)] : FLOW;
  const currentIndex = steps.indexOf(order.status);

  return (
    <Stack component="ol" aria-label="Order progress" sx={{ listStyle: 'none', m: 0, p: 0, ...sx }}>
      {steps.map((step, index) => {
        const event = events[step];
        const done = index <= currentIndex;
        const color = done ? `${STATUS_COLORS[step] === 'default' ? 'grey' : STATUS_COLORS[step]}.main` : 'grey.400';
        const last = index === steps.length - 1;

        return (
          <Stack component="li" key={step} direction="row" spacing={2} aria-current={index === currentIndex ? 'step' : undefined}>
            <Stack alignItems="center">
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '50%',
                  color: done ? 'common.white' : 'text.disabled',
                  bgcolor: done ? color : 'background.neutral',
                  border: done ? 'none' : (theme) => `dashed 1px ${theme.vars.palette.divider}`,
                }}
              >
                <Iconify icon={STATUS_ICONS[step]} width={18} />
              </Box>
              {!last && <Box sx={{ width: 2, flexGrow: 1, minHeight: 28, my: 0.5, bgcolor: index < currentIndex ? color : 'divider' }} />}
            </Stack>
            <Box sx={{ pb: last ? 0 : 2.5, pt: 0.5 }}>
              <Typography variant="subtitle2" sx={{ color: done ? 'text.primary' : 'text.disabled' }}>
                {STEP_LABELS[step] ?? step}
                {!done && ' · upcoming'}
              </Typography>
              {event && (
                <>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                    {fShopDateTime(event.date)}
                  </Typography>
                  {event.note && (
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {event.note}
                    </Typography>
                  )}
                </>
              )}
            </Box>
          </Stack>
        );
      })}
    </Stack>
  );
}
