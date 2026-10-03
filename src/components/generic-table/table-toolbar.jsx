import { memo } from 'react';
import PropTypes from 'prop-types';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import OutlinedInput from '@mui/material/OutlinedInput';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Iconify } from 'src/components/iconify';
import { FILTER_FIELD_TYPES } from './table-filter-fields';

// Filter Field Component (same as before, but add search handler)
const FilterField = memo(({ field, value, onChange, onSearchChange }) => {
  switch (field.type) {
    case FILTER_FIELD_TYPES.SEARCH:
      return (
        <TextField
          fullWidth
          size={field.size}
          value={value}
          onChange={onSearchChange || ((e) => onChange(field.key, e.target.value))}
          placeholder={field.placeholder}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
        />
      );

    case FILTER_FIELD_TYPES.DATE:
      return (
        <DatePicker
          label={field.label}
          value={value}
          onChange={(newValue) => onChange(field.key, newValue)}
          format={field.pickerFormat || 'DD/MM/YYYY'}
          slotProps={{
            textField: {
              fullWidth: true,
              size: field.size,
              placeholder: field.placeholder,
            },
          }}
        />
      );

    case FILTER_FIELD_TYPES.DATE_RANGE:
      return (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ width: 1 }}>
          <DatePicker
            label={field.startLabel}
            value={value?.startDate || null}
            onChange={(newValue) => onChange(field.key, { ...value, startDate: newValue })}
            format={field.pickerFormat || 'DD/MM/YYYY'}
            slotProps={{
              textField: {
                fullWidth: true,
                size: field.size,
              },
            }}
          />
          <DatePicker
            label={field.endLabel}
            value={value?.endDate || null}
            onChange={(newValue) => onChange(field.key, { ...value, endDate: newValue })}
            format={field.pickerFormat || 'DD/MM/YYYY'}
            slotProps={{
              textField: {
                fullWidth: true,
                size: field.size,
              },
            }}
          />
        </Stack>
      );

    case FILTER_FIELD_TYPES.SELECT:
      return (
        <TextField select fullWidth size={field.size} label={field.label} value={value} onChange={(e) => onChange(field.key, e.target.value)} placeholder={field.placeholder}>
          {field.options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      );

    case FILTER_FIELD_TYPES.MULTI_SELECT:
      return (
        <FormControl fullWidth size={field.size}>
          <InputLabel>{field.label}</InputLabel>
          <Select
            multiple
            input={<OutlinedInput label={field.label} />}
            value={value || []}
            onChange={(e) => onChange(field.key, e.target.value)}
            renderValue={(selected) => selected.map((selectedValue) => field.options.find((option) => option.value === selectedValue)?.label || selectedValue).join(', ')}
          >
            {field.options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                <Checkbox size="small" checked={(value || []).includes(option.value)} />
                <ListItemText primary={option.label} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );

    case FILTER_FIELD_TYPES.CUSTOM:
      const CustomComponent = field.component;
      return <CustomComponent value={value} onChange={(newValue) => onChange(field.key, newValue)} size={field.size} {...field.componentProps} />;

    default:
      return null;
  }
});

FilterField.displayName = 'FilterField';

FilterField.propTypes = {
  field: PropTypes.object.isRequired,
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func,
};

/**
 * Flexible Table Toolbar with dynamic filter fields
 */
export const FlexibleTableToolbar = memo(
  ({
    filterFields = [],
    filterValues = {},
    onFilterChange,
    onSearchChange, // ✅ New prop for custom search handler
    slots = {},
  }) => {
    // Separate search from other filters
    const searchField = filterFields.find((f) => f.type === FILTER_FIELD_TYPES.SEARCH);
    const otherFields = filterFields.filter((f) => f.type !== FILTER_FIELD_TYPES.SEARCH);

    // With exactly one other filter, keep it beside the search bar instead
    // of dropping it to its own row below — e.g. "search + status" fits on
    // one line. Two or more filters still wrap onto their own row, since
    // that many fields crowd out the search bar on smaller screens.
    const inlineField = otherFields.length === 1 ? otherFields[0] : null;
    const stackedFields = inlineField ? [] : otherFields;

    return (
      <Stack spacing={2} sx={{ p: 2.5 }}>
        {/* First Row: Search + inline filter (if only one) + Custom Slots */}
        {(searchField || inlineField || slots.beforeFilters || slots.afterFilters) && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ xs: 'stretch', md: 'center' }}>
            {slots.beforeFilters}

            {searchField && (
              <Box sx={{ flexGrow: 1 }}>
                <FilterField
                  field={searchField}
                  value={filterValues[searchField.key]}
                  onChange={onFilterChange}
                  onSearchChange={onSearchChange} // ✅ Pass custom search handler
                />
              </Box>
            )}

            {inlineField && (
              <Box
                sx={{
                  minWidth: inlineField.minWidth || 200,
                  flexGrow: inlineField.flexGrow || 0,
                  flexBasis: inlineField.flexBasis || 'auto',
                }}
              >
                <FilterField field={inlineField} value={filterValues[inlineField.key]} onChange={onFilterChange} />
              </Box>
            )}

            {slots.afterFilters}
          </Stack>
        )}

        {/* Second Row: Additional Filters (only when more than one) */}
        {stackedFields.length > 0 && (
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'stretch', sm: 'center' }} flexWrap="wrap">
            {stackedFields.map((field) => (
              <Box
                key={field.key}
                sx={{
                  minWidth: field.minWidth || 200,
                  flexGrow: field.flexGrow || 0,
                  flexBasis: field.flexBasis || 'auto',
                }}
              >
                <FilterField field={field} value={filterValues[field.key]} onChange={onFilterChange} />
              </Box>
            ))}
          </Stack>
        )}
      </Stack>
    );
  }
);

FlexibleTableToolbar.propTypes = {
  filterFields: PropTypes.arrayOf(PropTypes.object),
  filterValues: PropTypes.object,
  onFilterChange: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func,
  slots: PropTypes.shape({
    beforeFilters: PropTypes.node,
    afterFilters: PropTypes.node,
  }),
};

FlexibleTableToolbar.displayName = 'FlexibleTableToolbar';
