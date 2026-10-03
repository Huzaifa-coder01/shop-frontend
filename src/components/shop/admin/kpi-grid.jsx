import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

// ----------------------------------------------------------------------
// A responsive row of the template's AppKpiCard.
// items: AppKpiCard `item` objects — use `display` for pre-formatted values (e.g. PKR).
// columns: cards per row from the `md` breakpoint (3 by default).

export function KpiGrid({ items, loading = false, columns = 3, sx }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2.5,
        gridTemplateColumns: {
          xs: 'minmax(0, 1fr)',
          sm: `repeat(${Math.min(columns, 2)}, minmax(0, 1fr))`,
          md: `repeat(${Math.min(columns, 3)}, minmax(0, 1fr))`,
          lg: `repeat(${columns}, minmax(0, 1fr))`,
        },
        ...sx,
      }}
    >
      {items.map((item) => (loading ? <Skeleton key={item.title} variant="rounded" height={128} /> : <AppKpiCard key={item.title} item={item} />))}
    </Box>
  );
}
