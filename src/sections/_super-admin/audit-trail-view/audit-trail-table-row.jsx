import PropTypes from 'prop-types';
import { memo } from 'react';

import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Label } from 'src/components/label';

import { SEVERITY_COLOR, formatAdminDateTime, MODULE_LABEL } from '../admin-users-view/admin-users-config';
import { Box } from '@mui/material';

export const AuditTrailTableRow = memo(({ row, onViewRow }) => {
  return (
    <TableRow hover tabIndex={-1} onClick={onViewRow} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatAdminDateTime(row.timestamp)}</TableCell>

      <TableCell>
        <Box sx={{ typography: 'body2' }}>{row.actor}</Box>
        <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{row.actorRole}</Box>
      </TableCell>

      <TableCell sx={{ typography: 'subtitle2' }}>{row.action}</TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{MODULE_LABEL[row.module] ?? row.module}</TableCell>

      <TableCell>{row.target}</TableCell>

      <TableCell>
        <Label variant="soft" color={SEVERITY_COLOR[row.severity] || 'default'}>
          {row.severity}
        </Label>
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap', fontFamily: 'monospace', color: 'text.secondary' }}>{row.ip}</TableCell>
    </TableRow>
  );
});

AuditTrailTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  onViewRow: PropTypes.func.isRequired,
};

AuditTrailTableRow.displayName = 'AuditTrailTableRow';
