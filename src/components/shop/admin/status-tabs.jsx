import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { Label } from 'src/components/label';

import { STATUS_COLORS } from 'src/utils/constants';

// ----------------------------------------------------------------------
// options: [{ value, label, count }]

export function StatusTabs({ value, onChange, options, ariaLabel = 'Filter by status' }) {
  return (
    <Tabs
      value={value}
      onChange={(_, next) => onChange(next)}
      variant="scrollable"
      allowScrollButtonsMobile
      aria-label={ariaLabel}
      sx={{ px: 2.5, boxShadow: (theme) => `inset 0 -2px 0 0 ${theme.vars.palette.divider}` }}
    >
      {options.map((option) => (
        <Tab
          key={option.value}
          value={option.value}
          iconPosition="end"
          label={option.label}
          icon={
            <Label variant={option.value === value ? 'filled' : 'soft'} color={option.value === 'all' ? 'default' : STATUS_COLORS[option.value] ?? 'default'}>
              {option.count}
            </Label>
          }
        />
      ))}
    </Tabs>
  );
}
