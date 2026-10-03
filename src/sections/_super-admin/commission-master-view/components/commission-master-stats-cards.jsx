import Grid from '@mui/material/Unstable_Grid2';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

// ----------------------------------------------------------------------
// The KPI row used by the Commission Master tabs that do not build their
// own. Takes the same `item` shape AppKpiCard reads everywhere else:
// { title, total | display, format, icon, color, percent }.
// ----------------------------------------------------------------------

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
