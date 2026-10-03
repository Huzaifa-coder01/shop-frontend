import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';

import { fNumber, fPercent } from 'src/utils/format-number';
import { useResponsive } from 'src/hooks/use-responsive';

// ----------------------------------------------------------------------

function StatBlock({ label, value, color }) {
  return (
    <Box sx={{ py: 2, width: 1, textAlign: 'center' }}>
      <Box sx={{ typography: 'h4', color: color ? `${color}.main` : 'text.primary' }}>£{fNumber(value)}</Box>
      <Box sx={{ typography: 'body2', color: 'text.secondary' }}>{label}</Box>
    </Box>
  );
}

export function RefundImpactPanel({ title, subheader, data, ...other }) {
  const smUp = useResponsive('up', 'sm');

  const refundRate = data.gross > 0 ? (data.refundedFees / data.gross) * 100 : 0;

  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 1 }} />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        divider={
          <Divider
            flexItem
            orientation={smUp ? 'vertical' : 'horizontal'}
            sx={{ borderStyle: 'dashed' }}
          />
        }
        sx={{ px: 3 }}
      >
        <StatBlock label="Gross Revenue" value={data.gross} />
        <StatBlock label="Refunded Fees" value={data.refundedFees} color="error" />
        <StatBlock label="Net Revenue" value={data.net} color="success" />
      </Stack>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Box sx={{ px: 3, py: 2, typography: 'body2', color: 'text.secondary' }}>
        {fPercent(refundRate)} of gross revenue was refunded back to users this period.
      </Box>
    </Card>
  );
}
