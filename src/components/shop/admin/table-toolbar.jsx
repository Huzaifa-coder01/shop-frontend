import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// filters: [{ id, label, value, options: [{ value, label }] | string[], onChange }]

export function TableToolbar({ search, onSearch, searchPlaceholder = 'Search…', filters = [], onReset, canReset, children }) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} alignItems={{ md: 'center' }} sx={{ p: 2.5 }}>
      <TextField
        size="small"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        placeholder={searchPlaceholder}
        inputProps={{ 'aria-label': searchPlaceholder }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
        sx={{ flexGrow: 1, minWidth: { md: 240 } }}
      />

      <Stack direction="row" spacing={1.5} sx={{ overflowX: { xs: 'auto', md: 'visible' }, pt: { xs: 0.75, md: 0 }, pb: { xs: 0.5, md: 0 } }}>
        {filters.map((filter) => (
          <TextField
            key={filter.id}
            select
            size="small"
            label={filter.label}
            value={filter.value}
            onChange={(event) => filter.onChange(event.target.value)}
            sx={{ minWidth: filter.minWidth ?? 150, flexShrink: 0 }}
          >
            <MenuItem value="all">All</MenuItem>
            {filter.options.map((option) => {
              const item = typeof option === 'string' ? { value: option, label: option } : option;
              return (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              );
            })}
          </TextField>
        ))}
        {children}
        {onReset && canReset && (
          <Button color="error" onClick={onReset} startIcon={<Iconify icon="solar:trash-bin-minimalistic-linear" />} sx={{ flexShrink: 0 }}>
            Clear
          </Button>
        )}
      </Stack>
    </Stack>
  );
}
