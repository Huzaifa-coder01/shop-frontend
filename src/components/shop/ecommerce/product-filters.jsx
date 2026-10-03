import { memo, useMemo } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import { SEASONS, colorHex, SUIT_TYPES, FABRIC_TYPES, PRICE_RANGES, AVAILABILITY_OPTIONS } from 'src/utils/constants';

import { Iconify } from 'src/components/iconify';

import { FILTER_PARAMS, filterProducts } from 'src/features/products/filter-utils';

// ----------------------------------------------------------------------

const GROUPS = [
  { key: 'seasons', label: 'Season', options: SEASONS.map((v) => ({ id: v, label: v })) },
  { key: 'suitTypes', label: 'Suit Type', options: SUIT_TYPES.map((v) => ({ id: v, label: v })) },
  { key: 'fabrics', label: 'Fabric Type', options: FABRIC_TYPES.map((v) => ({ id: v, label: v })) },
  { key: 'prices', label: 'Price', options: PRICE_RANGES },
  { key: 'availability', label: 'Availability', options: AVAILABILITY_OPTIONS },
];

function ProductFiltersBase({ products = [], filters, lockedFilters = {}, onToggle, onReset, activeCount = 0 }) {
  const lockedKeys = Object.keys(lockedFilters);

  // Count how many products each option would show, given all *other* active filters
  const counts = useMemo(() => {
    const result = {};
    [...GROUPS.map((g) => g.key), 'colors'].forEach((key) => {
      const others = { ...filters, ...lockedFilters, [key]: lockedFilters[key] ?? [] };
      const pool = filterProducts(products, others);
      result[key] = pool;
    });
    return result;
  }, [products, filters, lockedFilters]);

  const colorOptions = useMemo(() => [...new Set(products.flatMap((p) => p.colors ?? []))].sort(), [products]);

  const countFor = (key, id) =>
    filterProducts(counts[key], {
      [key]: [id],
    }).length;

  return (
    <Stack spacing={2.5} divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} aria-label="Product filters" component="section">
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h6" component="h2" sx={{ fontFamily: (theme) => theme.typography.h3.fontFamily }}>
          Filters
        </Typography>
        <Button size="small" color="primary" onClick={onReset} disabled={!activeCount} startIcon={<Iconify icon="solar:restart-bold" width={16} />}>
          Clear all
        </Button>
      </Stack>

      {GROUPS.filter((group) => !lockedKeys.includes(group.key)).map((group) => (
        <Box key={group.key} component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
          <Typography component="legend" variant="subtitle2" sx={{ mb: 1 }}>
            {group.label}
          </Typography>
          <FormGroup>
            {group.options.map((option) => {
              const count = countFor(group.key, option.id);
              const checked = filters[group.key].includes(option.id);
              return (
                <FormControlLabel
                  key={option.id}
                  sx={{ mr: 0, '& .MuiFormControlLabel-label': { flexGrow: 1 } }}
                  control={
                    <Checkbox
                      size="small"
                      checked={checked}
                      onChange={() => onToggle(group.key, option.id)}
                      disabled={!count && !checked}
                      name={`${FILTER_PARAMS[group.key]}-${option.id}`}
                    />
                  }
                  label={
                    <Stack direction="row" justifyContent="space-between" sx={{ width: 1 }}>
                      <Typography variant="body2">{option.label}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                        {count}
                      </Typography>
                    </Stack>
                  }
                />
              );
            })}
          </FormGroup>
        </Box>
      ))}

      {!!colorOptions.length && (
        <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
          <Typography component="legend" variant="subtitle2" sx={{ mb: 1.5 }}>
            Color
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {colorOptions.map((color) => {
              const selected = filters.colors.includes(color);
              return (
                <Tooltip key={color} title={color}>
                  <ButtonBase
                    onClick={() => onToggle('colors', color)}
                    aria-label={`Color ${color}`}
                    aria-pressed={selected}
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      bgcolor: colorHex(color),
                      border: (theme) => `solid 1px ${theme.vars.palette.divider}`,
                      outline: selected ? '2px solid' : 'none',
                      outlineColor: 'primary.main',
                      outlineOffset: 2,
                      color: 'common.white',
                      '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'secondary.main' },
                    }}
                  >
                    {selected && <Iconify icon="eva:checkmark-fill" width={16} sx={{ filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.6))' }} />}
                  </ButtonBase>
                </Tooltip>
              );
            })}
          </Stack>
        </Box>
      )}
    </Stack>
  );
}

export const ProductFilters = memo(ProductFiltersBase);
