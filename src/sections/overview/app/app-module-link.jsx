import PropTypes from 'prop-types';

import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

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
  href: PropTypes.string,
  // The module's own name, so the destination is obvious before clicking
  label: PropTypes.string.isRequired,
  tooltip: PropTypes.string,
  size: PropTypes.string,
};
