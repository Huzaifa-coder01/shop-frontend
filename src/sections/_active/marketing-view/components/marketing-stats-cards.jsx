import PropTypes from 'prop-types';

import Box from '@mui/material/Box';

import { CONFIG } from 'src/config-global';

import { CourseWidgetSummary } from 'src/sections/overview/course/course-widget-summary';

// ----------------------------------------------------------------------
// Shared summary strip. Each tab passes the three or four numbers that
// matter for its own surface; the layout and icon set stay identical so
// the module reads as one screen across tabs.
// ----------------------------------------------------------------------

const ICON_BY_KIND = {
  folder: 'ic-folder',
  dashboard: 'ic-dashboard',
  analytics: 'ic-analytics',
  user: 'ic-user',
};

export function MarketingStatsCards({ items }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: `repeat(${items.length}, minmax(0, 1fr))` },
        width: 1,
      }}
    >
      {items.map((item) => (
        <CourseWidgetSummary
          key={item.title}
          title={item.title}
          total={item.total}
          currency={item.currency}
          helperText={item.helperText}
          icon={`${CONFIG.site.basePath}/assets/icons/navbar/${ICON_BY_KIND[item.icon] || 'ic-folder'}.svg`}
          color={item.color || 'primary'}
          sx={{ py: 2, pl: 2.5, pr: 2.5 }}
        />
      ))}
    </Box>
  );
}

MarketingStatsCards.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      total: PropTypes.number.isRequired,
      currency: PropTypes.string,
      helperText: PropTypes.string,
      icon: PropTypes.string,
      color: PropTypes.string,
    })
  ).isRequired,
};
