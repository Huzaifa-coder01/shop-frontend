import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { adminCardSx } from './card-styles';
import { MoveButtons } from './sortable-list';

// ----------------------------------------------------------------------

export function ContentSectionCard({ title, typeLabel, icon, summary, visible, onToggle, onEdit, onPreview, handle, moveUp, moveDown }) {
  return (
    <Card
      sx={{
        ...adminCardSx,
        p: 1.5,
        borderLeft: (theme) => `solid 3px ${visible ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
        bgcolor: visible ? 'background.paper' : 'background.neutral',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={{ xs: 0.5, sm: 1.5 }}>
        {handle ?? <Box sx={{ width: 40, flexShrink: 0 }} />}
        <Box
          sx={{
            width: 44,
            height: 44,
            flexShrink: 0,
            borderRadius: 1.5,
            display: { xs: 'none', sm: 'grid' },
            placeItems: 'center',
            color: visible ? 'primary.main' : 'text.disabled',
            bgcolor: visible ? 'primary.lighter' : 'background.paper',
          }}
        >
          <Iconify icon={icon} width={24} />
        </Box>
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="subtitle1" noWrap sx={{ color: visible ? 'text.primary' : 'text.secondary' }}>
              {title}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.disabled', display: { xs: 'none', md: 'inline' } }} noWrap>
              {typeLabel}
            </Typography>
          </Stack>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }} noWrap>
            {visible ? summary : 'Hidden from the home page'}
          </Typography>
        </Box>
        {(moveUp || moveDown) && (
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <MoveButtons label={title} onUp={moveUp} onDown={moveDown} />
          </Box>
        )}
        <Tooltip title={visible ? 'Visible — click to hide' : 'Hidden — click to show'}>
          <Switch checked={visible} onChange={onToggle} inputProps={{ 'aria-label': `Show ${title}` }} />
        </Tooltip>
        {onPreview && (
          <Tooltip title="Preview">
            <IconButton onClick={onPreview} aria-label={`Preview ${title}`}>
              <Iconify icon="solar:eye-bold" />
            </IconButton>
          </Tooltip>
        )}
        <Tooltip title="Edit">
          <IconButton onClick={onEdit} aria-label={`Edit ${title}`} color="primary">
            <Iconify icon="solar:pen-bold" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Card>
  );
}
