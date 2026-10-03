import PropTypes from 'prop-types';
import { memo } from 'react';

import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { fDisplayDate } from 'src/utils/format-time';
import { fNumber, fPercent } from 'src/utils/format-number';

import { BANNER_STATUS_COLOR } from '../marketing-config';

// ----------------------------------------------------------------------

export const MarketingBannerTableRow = memo(({ row, serialNumber, onEditRow, onToggleRow, onDeleteRow }) => {
  const ctr = row.impressions ? (row.clicks / row.impressions) * 100 : 0;

  const actions = [
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit banner', onClick: onEditRow },
    {
      key: 'toggle',
      icon: row.status === 'Active' ? 'solar:pause-bold' : 'solar:play-bold',
      tooltip: row.status === 'Active' ? 'Pause banner' : 'Activate banner',
      color: row.status === 'Active' ? 'warning' : 'success',
      onClick: onToggleRow,
      hidden: row.status === 'Expired',
    },
    { key: 'delete', icon: 'solar:trash-bin-trash-bold', tooltip: 'Delete banner', color: 'error', onClick: onDeleteRow },
  ];

  return (
    <TableRow hover tabIndex={-1}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar variant="rounded" src={row.imageUrl} alt={row.title} sx={{ width: 56, height: 40 }} />
          <Stack sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" noWrap>
              {row.title}
            </Typography>
            <Tooltip title={row.subtitle} placement="top" arrow>
              <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
                {row.subtitle}
              </Typography>
            </Tooltip>
          </Stack>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{row.placement}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
            {row.linkType === 'No Action' ? 'No tap action' : `${row.linkType}: ${row.linkTarget}`}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.audience}</TableCell>

      <TableCell align="center">
        <Label variant="soft" color="default">
          {row.priority}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{fDisplayDate(row.startDate)}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            to {fDisplayDate(row.endDate)}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{fNumber(row.impressions)}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {fNumber(row.clicks)} clicks · {fPercent(ctr)} CTR
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={BANNER_STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

MarketingBannerTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onToggleRow: PropTypes.func.isRequired,
  onDeleteRow: PropTypes.func.isRequired,
};

MarketingBannerTableRow.displayName = 'MarketingBannerTableRow';
