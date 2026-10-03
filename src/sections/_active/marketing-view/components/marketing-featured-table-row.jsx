import PropTypes from 'prop-types';
import { memo } from 'react';

import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { fCurrency, fNumber } from 'src/utils/format-number';
import { fDisplayDate } from 'src/utils/format-time';

import { FEATURED_STATUS_COLOR } from '../marketing-config';

// ----------------------------------------------------------------------

export const MarketingFeaturedTableRow = memo(({ row, serialNumber, isFirstInSurface, isLastInSurface, onEditRow, onMoveUp, onMoveDown, onClearRow, onDeleteRow }) => {
  const isAssigned = Boolean(row.listingName);

  const actions = [
    { key: 'edit', icon: 'solar:pen-bold', tooltip: isAssigned ? 'Edit slot' : 'Assign a listing', onClick: onEditRow },
    {
      key: 'clear',
      icon: 'solar:eraser-bold',
      tooltip: 'Clear this slot',
      color: 'warning',
      onClick: onClearRow,
      hidden: !isAssigned,
    },
    { key: 'delete', icon: 'solar:trash-bin-trash-bold', tooltip: 'Delete slot', color: 'error', onClick: onDeleteRow },
  ];

  return (
    <TableRow hover tabIndex={-1}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Typography variant="subtitle2">{row.slotName}</Typography>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{row.surface}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {row.listingType} slot
          </Typography>
        </Stack>
      </TableCell>

      <TableCell>
        {isAssigned ? (
          <Stack sx={{ minWidth: 0 }}>
            <Tooltip title={row.listingName} placement="top" arrow>
              <Typography variant="body2" sx={{ maxWidth: 280 }} noWrap>
                {row.listingName}
              </Typography>
            </Tooltip>
            <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
              {row.listingId} · {row.ownerName}
            </Typography>
          </Stack>
        ) : (
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            Unassigned — open for sale
          </Typography>
        )}
      </TableCell>

      {/* Placement control: the arrows swap this slot with its neighbour
            on the same surface, which is how the running order is changed. */}
      <TableCell align="center">
        <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="center">
          <Tooltip title="Move up">
            <span>
              <IconButton size="small" onClick={onMoveUp} disabled={isFirstInSurface}>
                <Iconify icon="solar:alt-arrow-up-bold" width={16} />
              </IconButton>
            </span>
          </Tooltip>

          <Label variant="soft" color="default">
            {row.position}
          </Label>

          <Tooltip title="Move down">
            <span>
              <IconButton size="small" onClick={onMoveDown} disabled={isLastInSurface}>
                <Iconify icon="solar:alt-arrow-down-bold" width={16} />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {row.startDate ? (
          <Stack>
            <Typography variant="body2">{fDisplayDate(row.startDate)}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              to {fDisplayDate(row.endDate)}
            </Typography>
          </Stack>
        ) : (
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            —
          </Typography>
        )}
      </TableCell>

      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{fCurrency(row.slotPrice)}</Typography>
          {row.impressions > 0 && (
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {fNumber(row.impressions)} views
            </Typography>
          )}
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={FEATURED_STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

MarketingFeaturedTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  isFirstInSurface: PropTypes.bool.isRequired,
  isLastInSurface: PropTypes.bool.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onMoveUp: PropTypes.func.isRequired,
  onMoveDown: PropTypes.func.isRequired,
  onClearRow: PropTypes.func.isRequired,
  onDeleteRow: PropTypes.func.isRequired,
};

MarketingFeaturedTableRow.displayName = 'MarketingFeaturedTableRow';
