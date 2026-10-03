import PropTypes from 'prop-types';
import { memo } from 'react';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Label } from 'src/components/label';
import { fNumber, fPercent } from 'src/utils/format-number';
import { fDisplayDateTime } from 'src/utils/format-time';

import { CAMPAIGN_STATUS_COLOR } from '../marketing-config';

// ----------------------------------------------------------------------

export const MarketingEmailTableRow = memo(({ row, serialNumber, onEditRow, onSendRow, onCancelRow, onDeleteRow }) => {
  const openRate = row.delivered ? (row.opened / row.delivered) * 100 : 0;
  const clickRate = row.delivered ? (row.clicked / row.delivered) * 100 : 0;
  const isEditable = row.status === 'Draft' || row.status === 'Scheduled';

  const actions = [
    { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit campaign', onClick: onEditRow, hidden: !isEditable },
    { key: 'send', icon: 'solar:plain-bold', tooltip: 'Send now', color: 'success', onClick: onSendRow, hidden: !isEditable },
    {
      key: 'cancel',
      icon: 'solar:close-circle-bold',
      tooltip: 'Cancel campaign',
      color: 'warning',
      onClick: onCancelRow,
      hidden: row.status !== 'Scheduled',
    },
    {
      key: 'delete',
      icon: 'solar:trash-bin-trash-bold',
      tooltip: 'Delete campaign',
      color: 'error',
      onClick: onDeleteRow,
      hidden: row.status === 'Sending',
    },
  ];

  return (
    <TableRow hover tabIndex={-1}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{serialNumber}</TableCell>

      <TableCell>
        <Stack sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" noWrap>
            {row.name}
          </Typography>
          <Tooltip title={row.subject} placement="top" arrow>
            <Typography variant="caption" sx={{ color: 'text.secondary', maxWidth: 280 }} noWrap>
              {row.subject}
            </Typography>
          </Tooltip>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2" noWrap>
            {row.templateName}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {row.templateId}
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Stack>
          <Typography variant="body2">{row.segment}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {fNumber(row.recipients)} recipients
          </Typography>
        </Stack>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {row.sentAt ? (
          <Stack>
            <Typography variant="body2">{fDisplayDateTime(row.sentAt)}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Sent
            </Typography>
          </Stack>
        ) : (
          <Stack>
            <Typography variant="body2">{row.scheduledAt ? fDisplayDateTime(row.scheduledAt) : '—'}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {row.scheduledAt ? 'Scheduled' : 'Not scheduled'}
            </Typography>
          </Stack>
        )}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {row.delivered ? (
          <Stack>
            <Typography variant="body2">
              {fPercent(openRate)} / {fPercent(clickRate)}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {fNumber(row.delivered)} delivered · {fNumber(row.bounced)} bounced
            </Typography>
          </Stack>
        ) : (
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Not sent yet
          </Typography>
        )}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <Label variant="soft" color={CAMPAIGN_STATUS_COLOR[row.status] || 'default'}>
          {row.status}
        </Label>
      </TableCell>

      <TableCell>
        <GenericTableRowActions actions={actions} />
      </TableCell>
    </TableRow>
  );
});

MarketingEmailTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  serialNumber: PropTypes.number.isRequired,
  onEditRow: PropTypes.func.isRequired,
  onSendRow: PropTypes.func.isRequired,
  onCancelRow: PropTypes.func.isRequired,
  onDeleteRow: PropTypes.func.isRequired,
};

MarketingEmailTableRow.displayName = 'MarketingEmailTableRow';
