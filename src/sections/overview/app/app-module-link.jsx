import PropTypes from 'prop-types';

import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// Every card on the dashboard is a summary of something that lives in a
// module. This is the way through to it, so a number on the dashboard is
// never a dead end.
//
// Pass `label` to name the destination — "Commission Master", "Cities &
// Zones" — rather than a generic "view more", so the reader knows where
// they are about to land.
// ----------------------------------------------------------------------

export function AppModuleLink({ href, label, tooltip, size = 'small', ...other }) {
  if (!href) return null;

  return (
    <Tooltip title={tooltip ?? `Open ${label}`}>
      <Button component={RouterLink} href={href} size={size} endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={16} />} sx={{ flexShrink: 0 }} {...other}>
        {label}
      </Button>
    </Tooltip>
  );
}

AppModuleLink.propTypes = {
  // Where the card's data actually lives
  href: PropTypes.string,
  // The module's own name, so the destination is obvious before clicking
  label: PropTypes.string.isRequired,
  tooltip: PropTypes.string,
  size: PropTypes.string,
};
