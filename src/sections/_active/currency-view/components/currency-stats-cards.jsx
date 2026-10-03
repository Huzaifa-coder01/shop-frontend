import Box from '@mui/material/Box';

import { CONFIG } from 'src/config-global';

import { CourseWidgetSummary } from 'src/sections/overview/course/course-widget-summary';

// ----------------------------------------------------------------------

export function CurrencyStatsCards({ totalCurrencies, enabledCurrencies, defaultCurrencyCode }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
        width: 1,
      }}
    >
      <Box>
        <CourseWidgetSummary
          title="Total currencies"
          total={totalCurrencies}
          helperText="Listed on platform"
          icon={`${CONFIG.site.basePath}/assets/icons/navbar/ic-folder.svg`}
          color="primary"
          sx={{ py: 2, pl: 2.5, pr: 2.5 }}
        />
      </Box>

      <Box>
        <CourseWidgetSummary
          title="Enabled"
          total={enabledCurrencies}
          helperText="Active right now"
          icon={`${CONFIG.site.basePath}/assets/icons/navbar/ic-dashboard.svg`}
          color="success"
          sx={{ py: 2, pl: 2.5, pr: 2.5 }}
        />
      </Box>

      <Box>
        <CourseWidgetSummary
          title="Default"
          total={defaultCurrencyCode ? 1 : 0}
          helperText={defaultCurrencyCode ? `${defaultCurrencyCode} is default` : 'No default yet'}
          icon={`${CONFIG.site.basePath}/assets/icons/navbar/ic-analytics.svg`}
          color="warning"
          sx={{ py: 2, pl: 2.5, pr: 2.5 }}
        />
      </Box>
    </Box>
  );
}
