import Grid from '@mui/material/Unstable_Grid2';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

export function CommissionMasterStatsCards({ items = [] }) {
  return (
    <Grid container spacing={3}>
      {items.map((item) => (
        <Grid key={item.title} xs={12} sm={6} md={3}>
          <AppKpiCard item={item} />
        </Grid>
      ))}
    </Grid>
  );
}
