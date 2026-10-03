import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';

import { Scrollbar } from 'src/components/scrollbar';

import { PERMISSION_ACTIONS, PERMISSION_MODULES, hasPermission } from '../admin-users-config';

// ----------------------------------------------------------------------
// Module × action grid. Read-only unless `onToggle` is passed.
// When `baseline` (the role's matrix) is given, cells that differ from it
// are highlighted as per-admin overrides: green = granted, red = revoked.
// ----------------------------------------------------------------------

export function PermissionMatrix({ matrix, baseline, onToggle, onToggleRow, disabled = false, sx }) {
  const editable = Boolean(onToggle) && !disabled;

  return (
    <Scrollbar sx={sx}>
      <Table size="small" sx={{ minWidth: 640 }}>
        <TableHead>
          <TableRow>
            <TableCell>Module</TableCell>

            {PERMISSION_ACTIONS.map((action) => (
              <TableCell key={action.value} align="center" sx={{ width: 96 }}>
                {action.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {PERMISSION_MODULES.map((module) => {
            const grantedCount = matrix?.[module.value]?.length ?? 0;
            const allGranted = grantedCount === PERMISSION_ACTIONS.length;

            return (
              <TableRow key={module.value} hover>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {onToggleRow && (
                      <Checkbox
                        size="small"
                        disabled={!editable}
                        checked={allGranted}
                        indeterminate={grantedCount > 0 && !allGranted}
                        onChange={(event) => onToggleRow(module.value, event.target.checked)}
                        inputProps={{ 'aria-label': `All ${module.label} permissions` }}
                      />
                    )}

                    <Box component="span" sx={{ typography: 'body2' }}>
                      {module.label}
                    </Box>
                  </Box>
                </TableCell>

                {PERMISSION_ACTIONS.map((action) => {
                  const checked = hasPermission(matrix, module.value, action.value);
                  const isOverride = Boolean(baseline) && checked !== hasPermission(baseline, module.value, action.value);

                  const cell = (
                    <Checkbox
                      size="small"
                      checked={checked}
                      disabled={!editable}
                      onChange={editable ? (event) => onToggle(module.value, action.value, event.target.checked) : undefined}
                      inputProps={{ 'aria-label': `${module.label} ${action.label}` }}
                      sx={isOverride ? { color: 'error.main', '&.Mui-checked': { color: 'success.main' } } : undefined}
                    />
                  );

                  return (
                    <TableCell key={action.value} align="center" padding="checkbox">
                      {isOverride ? (
                        <Tooltip title={checked ? 'Granted to this admin only' : 'Revoked for this admin'} arrow>
                          <span>{cell}</span>
                        </Tooltip>
                      ) : (
                        cell
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Scrollbar>
  );
}

PermissionMatrix.propTypes = {
  matrix: PropTypes.object,
  baseline: PropTypes.object,
  onToggle: PropTypes.func,
  onToggleRow: PropTypes.func,
  disabled: PropTypes.bool,
  sx: PropTypes.object,
};
