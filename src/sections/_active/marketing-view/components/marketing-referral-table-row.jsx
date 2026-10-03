import PropTypes from 'prop-types';
import { memo } from 'react';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { fCurrency, fNumber } from 'src/utils/format-number';

import { REFERRAL_STATUS_COLOR, REFERRAL_TRIGGER_OPTIONS } from '../marketing-config';

// ----------------------------------------------------------------------

function formatReward(rewardType, value) {
  if (rewardType === 'Percentage Discount') return `${value}%`;
  return fCurrency(value);
}

function triggerLabel(trigger) {
  return REFERRAL_TRIGGER_OPTIONS.find((option) => option.value === trigger)?.label || trigger;
}

export const MarketingReferralTableRow = memo(({ row, serialNumber, onEditRow, onToggleRow, onDeleteRow }) => {
  const isActive = row.status === 'Active';

  const actions = [
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit programme', onClick: onEditRow },
    {
      key: 'toggle',
      icon: isActive ? 'solar:pause-bold' : 'solar:play-bold',
      tooltip: isActive ? 'Pause programme' : 'Activate programme',
      color: isActive ? 'warning' : 'success',
      onClick: onToggleRow,
    },
    { key: 'delete', icon: 'solar:trash-bin-trash-bold', tooltip: 'Delete programme', color: 'error', onClick: onDeleteRow },
  ];

  return (
    <TableRow hover tabIndex={-1}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell>
        <Stack sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" noWrap>
            {row.name}
          </Typography>
          <Tooltip title={row.description} placement="top" arrow>
            <Typography variant="caption" sx={{ color: 'text.secondary', maxWidth: 260 }} noWrap>
              {row.description}
            </Typography>
          </Tooltip>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{row.audience}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {fNumber(row.totalReferrals)} referred · {fNumber(row.convertedReferrals)} converted
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{formatReward(row.referrerRewardType, row.referrerRewardValue)}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {row.referrerRewardType}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{formatReward(row.refereeRewardType, row.refereeRewardValue)}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {row.refereeRewardType}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell>
        <Stack sx={{ minWidth: 0 }}>
          <Typography variant="body2" noWrap>
            {triggerLabel(row.trigger)}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {row.minBookingValue > 0 ? `Min booking ${fCurrency(row.minBookingValue)}` : 'No minimum booking'}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{row.maxReferralsPerUser} per user</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Reward expires in {row.rewardExpiryDays} days
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={REFERRAL_STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

MarketingReferralTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onToggleRow: PropTypes.func.isRequired,
  onDeleteRow: PropTypes.func.isRequired,
};

MarketingReferralTableRow.displayName = 'MarketingReferralTableRow';
