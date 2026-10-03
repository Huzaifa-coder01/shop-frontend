import Box from '@mui/material/Box';
import Radio from '@mui/material/Radio';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// A large, fully clickable radio option (shipping & payment choices).

export function OptionCard({ name, value, checked, onChange, title, description, icon, extra, disabled }) {
  const id = `${name}-${value}`;

  return (
    <Box
      component="label"
      htmlFor={id}
      sx={{
        p: 2,
        gap: 1.5,
        display: 'flex',
        alignItems: 'center',
        borderRadius: 1.5,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        bgcolor: checked ? 'primary.lighter' : 'background.paper',
        border: (theme) => `solid ${checked ? 2 : 1}px ${checked ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
        transition: (theme) => theme.transitions.create(['border-color', 'background-color']),
        '&:hover': !disabled && { borderColor: 'primary.main' },
        '&:focus-within': { outline: '2px solid', outlineColor: 'secondary.main', outlineOffset: 2 },
      }}
    >
      <Radio id={id} name={name} value={value} checked={checked} onChange={() => onChange(value)} disabled={disabled} sx={{ p: 0.5 }} />
      {icon && <Iconify icon={icon} width={28} sx={{ color: checked ? 'primary.main' : 'text.secondary', flexShrink: 0 }} />}
      <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography variant="subtitle2">{title}</Typography>
        {description && (
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {description}
          </Typography>
        )}
      </Stack>
      {extra && (
        <Typography variant="subtitle2" sx={{ flexShrink: 0, color: checked ? 'primary.main' : 'text.primary' }}>
          {extra}
        </Typography>
      )}
    </Box>
  );
}
