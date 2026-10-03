import Grid from '@mui/material/Unstable_Grid2';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

// ----------------------------------------------------------------------

export function PayoutKpiRow({ kpis }) {
  const failedRate = kpis.payoutCount ? (kpis.failedCount / kpis.payoutCount) * 100 : 0;

  return (
    <Grid container spacing={{ xs: 2, md: 3 }}>
      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard title="Net Payout (Period)" total={kpis.netPayoutTotal} percent={0} format="currency" icon="solar:wallet-money-bold" color="success" />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard title="Gross Fee Revenue" total={kpis.grossFeeRevenueTotal} percent={0} format="currency" icon="solar:dollar-minimalistic-bold" color="primary" />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard title="Interchange & Processing Fees" total={kpis.interchangeAndFeesTotal} percent={0} format="currency" icon="solar:card-transfer-bold" color="warning" />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard title="Failed Payouts" total={kpis.failedCount} percent={-failedRate} format="number" icon="solar:danger-triangle-bold" color="error" />
      </Grid>
    </Grid>
  );
}
