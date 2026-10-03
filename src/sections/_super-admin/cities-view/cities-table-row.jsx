import PropTypes from 'prop-types';
import { memo } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { FlagIcon, Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { STATUS_COLOR, countCommissionOverrides, fUsd, getEffectiveCityStatus, getStatusReason } from './cities-config';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
// A city can only be launched once its checklist is complete, and never
// while its country is paused or still planned.
// ----------------------------------------------------------------------

export const CitiesTableRow = memo(({ row, country, serialNumber, onViewRow, onEditRow, onLaunchRow, onPauseRow }) => {
  const status = getEffectiveCityStatus(row, country);
  const reason = getStatusReason(row, country);
  const overrides = countCommissionOverrides(row);

  const actions = [
    { key: 'view', icon: 'solar:eye-bold', tooltip: 'View Details', onClick: onViewRow },
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit city', onClick: onEditRow },
    {
      key: 'launch',
      icon: 'solar:rocket-bold',
      tooltip: status === 'Paused' ? 'Resume city' : 'Launch city',
      color: 'success',
      onClick: onLaunchRow,
      hidden: status === 'Live',
    },
    {
      key: 'pause',
      icon: 'solar:pause-circle-bold',
      tooltip: 'Pause city',
      color: 'warning',
      onClick: onPauseRow,
      hidden: status !== 'Live',
    },
  ];

  return (
    <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell>
        <Box sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{row.name}</Box>
        <Box sx={{ typography: 'caption', color: 'text.secondary', whiteSpace: 'nowrap' }}>{row.region || row.timezone}</Box>
      </TableCell>

      <TableCell>
        <Stack direction="row" spacing={1} alignItems="center">
          {country?.code && <FlagIcon code={country.code} />}
          <Box sx={{ typography: 'body2', whiteSpace: 'nowrap' }}>{country?.name || '—'}</Box>
        </Stack>
      </TableCell>

      <TableCell>
        <Label variant="soft" color={STATUS_COLOR[status] || 'default'}>
          {status}
        </Label>

        {reason && <Box sx={{ typography: 'caption', color: 'warning.main', mt: 0.5, maxWidth: 180 }}>{reason}</Box>}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {overrides > 0 ? (
          <Label variant="soft" color="warning">
            {overrides} override{overrides === 1 ? '' : 's'}
          </Label>
        ) : (
          <Box sx={{ typography: 'body2', color: 'text.secondary' }}>Platform default</Box>
        )}
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        {fUsd(row.performance?.gmv)}
      </TableCell>

      <TableCell onClick={(event) => event.stopPropagation()}>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

CitiesTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  country: PropTypes.object,
  serialNumber: PropTypes.number.isRequired,
  onViewRow: PropTypes.func.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onLaunchRow: PropTypes.func.isRequired,
  onPauseRow: PropTypes.func.isRequired,
};

CitiesTableRow.displayName = 'CitiesTableRow';
