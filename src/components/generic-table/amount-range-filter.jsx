import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

// ----------------------------------------------------------------------
// Custom filter field (wired via createFilterField.custom) for a min/max
// amount range — the generic filter-field factory has no built-in number
// range type, so this plugs into FlexibleTableToolbar's CUSTOM slot.
// ----------------------------------------------------------------------

export function AmountRangeFilter({ value, onChange, size = 'small' }) {
  const handleChange = (key) => (event) => {
    const rawValue = event.target.value;
    onChange({ ...value, [key]: rawValue === '' ? '' : Number(rawValue) });
  };

  return (
    <Stack direction="row" spacing={1}>
      <TextField
        type="number"
        label="Min £"
        size={size}
        value={value?.min ?? ''}
        onChange={handleChange('min')}
        InputProps={{ startAdornment: <InputAdornment position="start">£</InputAdornment> }}
      />

      <TextField
        type="number"
        label="Max £"
        size={size}
        value={value?.max ?? ''}
        onChange={handleChange('max')}
        InputProps={{ startAdornment: <InputAdornment position="start">£</InputAdornment> }}
      />
    </Stack>
  );
}

AmountRangeFilter.propTypes = {
  value: PropTypes.shape({ min: PropTypes.oneOfType([PropTypes.number, PropTypes.string]), max: PropTypes.oneOfType([PropTypes.number, PropTypes.string]) }),
  onChange: PropTypes.func.isRequired,
  size: PropTypes.oneOf(['small', 'medium']),
};
