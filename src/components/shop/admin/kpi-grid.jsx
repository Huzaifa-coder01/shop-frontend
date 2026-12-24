import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

export function KpiGrid({ items, loading = false, columns = 3, sx }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: { xs: 1.5, sm: 2, md: 2.5 },
        gridTemplateColumns: {
          xs: `repeat(${Math.min(columns, 2)}, minmax(0, 1fr))`,
          md: `repeat(${Math.min(columns, 3)}, minmax(0, 1fr))`,
          lg: `repeat(${columns}, minmax(0, 1fr))`,
        },
        // An odd last card fills its row while the grid has two columns
        ...(columns > 1 && items.length % 2 === 1 && { '& > :last-child': { gridColumn: { xs: 'span 2', md: 'auto' } } }),
        ...sx,
      }}
    >
      {items.map((item) => (loading ? <Skeleton key={item.title} variant="rounded" height={128} /> : <AppKpiCard key={item.title} item={item} />))}
    </Box>
  );
}
