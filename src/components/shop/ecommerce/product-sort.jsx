import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

import { SORT_OPTIONS } from 'src/utils/constants';

// ----------------------------------------------------------------------

export function ProductSort({ value, onChange, sx }) {
  return (
    <TextField
      select
      size="small"
      label="Sort by"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      sx={{ minWidth: { xs: 150, sm: 200 }, '& .MuiInputBase-root': { bgcolor: 'background.paper' }, ...sx }}
    >
      {SORT_OPTIONS.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  );
}
