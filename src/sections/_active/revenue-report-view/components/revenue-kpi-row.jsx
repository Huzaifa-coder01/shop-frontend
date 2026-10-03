import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Unstable_Grid2';

import { fNumber } from 'src/utils/format-number';
import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

// ----------------------------------------------------------------------

export function RevenueKpiRow({ kpis }) {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }}>
      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          title="Total Revenue (Period)"
          total={kpis.totalRevenue}
          percent={kpis.percentChange}
          format="currency"
          icon="solar:dollar-minimalistic-bold"
          color="success"
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          title="Fee-Generating Transactions"
          total={kpis.feeGeneratingCount}
          percent={kpis.feeGeneratingCountChange}
          format="number"
          icon="solar:bill-list-bold"
          color="primary"
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard
          title="Average Fee per Transaction"
          total={kpis.avgFeePerTransaction}
          percent={kpis.avgFeeChange}
          format="currency"
          icon="solar:calculator-minimalistic-bold"
          color="info"
        />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <Card sx={{ p: 3, height: 1 }}>
          <Box sx={{ typography: 'body2', color: 'text.secondary', mb: 2 }}>Revenue by Fee Type</Box>

          {kpis.byFeeRule.map((rule) => (
            <Box
              key={rule.key}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 1,
                '&:last-of-type': { mb: 0 },
              }}
            >
              <Box sx={{ typography: 'body2', color: 'text.secondary' }}>{rule.label}</Box>
              <Box sx={{ typography: 'subtitle2' }}>£{fNumber(rule.totalFee)}</Box>
            </Box>
          ))}

          {!kpis.byFeeRule.length && (
            <Box sx={{ typography: 'body2', color: 'text.disabled' }}>No fee-generating transactions in this period.</Box>
          )}
        </Card>
      </Grid>
    </Grid>
  );
}
