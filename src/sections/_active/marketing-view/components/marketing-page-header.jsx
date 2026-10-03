import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// Title / description / primary action row that sits above each list
// view table, so every Marketing surface introduces itself the same way.
// ----------------------------------------------------------------------

export function MarketingPageHeader({ title, description, actionLabel, actionIcon = 'mingcute:add-line', onAction, children }) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', md: 'center' },
        flexDirection: { xs: 'column', md: 'row' },
      }}
    >
      <Box>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {description}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
        {children}

        {!!actionLabel && (
          <Button color="primary" variant="contained" startIcon={<Iconify icon={actionIcon} />} onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </Box>
    </Box>
  );
}

MarketingPageHeader.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  actionLabel: PropTypes.string,
  actionIcon: PropTypes.string,
  onAction: PropTypes.func,
  children: PropTypes.node,
};
