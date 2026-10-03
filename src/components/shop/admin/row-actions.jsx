import { useState } from 'react';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// actions: [{ label, icon, onClick?, href?, target?, color?, hidden? }]

export function RowActions({ label = 'Actions', actions }) {
  const [anchor, setAnchor] = useState(null);
  const close = () => setAnchor(null);

  return (
    <>
      <IconButton
        aria-label={label}
        aria-haspopup="menu"
        onClick={(event) => {
          event.stopPropagation();
          setAnchor(event.currentTarget);
        }}
      >
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={!!anchor}
        onClose={close}
        onClick={(event) => event.stopPropagation()}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {actions
          .filter((action) => !action.hidden)
          .map((action) => (
            <MenuItem
              key={action.label}
              {...(action.href && { component: RouterLink, href: action.href, target: action.target })}
              onClick={() => {
                close();
                action.onClick?.();
              }}
              sx={{ color: action.color ? `${action.color}.main` : undefined }}
            >
              <ListItemIcon sx={{ color: 'inherit' }}>
                <Iconify icon={action.icon} />
              </ListItemIcon>
              {action.label}
            </MenuItem>
          ))}
      </Menu>
    </>
  );
}
