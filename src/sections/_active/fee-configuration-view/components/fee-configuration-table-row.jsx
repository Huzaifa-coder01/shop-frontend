import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { fCurrency, fPercent } from 'src/utils/format-number';

import { FEE_TYPES, TRANSACTION_TYPES } from '../fee-configuration-config';

// ----------------------------------------------------------------------

export function FeeConfigurationTableRow({ row, onEdit }) {
  const transactionType = TRANSACTION_TYPES.find((type) => type.value === row.transactionType);
  const feeType = FEE_TYPES.find((type) => type.value === row.feeType);

  const formattedValue = row.feeType === 'percentage' ? fPercent(row.value) : fCurrency(row.value);

  return (
    <TableRow hover>
      <TableCell>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="subtitle2">{transactionType?.label || row.transactionType}</Typography>
        </Stack>
      </TableCell>

      <TableCell>
        <Chip label={feeType?.label} size="small" color={row.feeType === 'percentage' ? 'info' : 'default'} variant="soft" />
      </TableCell>

      <TableCell>
        <Typography variant="subtitle2">{formattedValue}</Typography>
      </TableCell>

      <TableCell align="center">
        <Chip label={row.enabled ? 'Active' : 'Inactive'} size="small" color={row.enabled ? 'success' : 'error'} variant="soft" />
      </TableCell>

      <TableCell align="center">
        <IconButton color="default" size="small" onClick={() => onEdit(row)}>
          <Iconify icon="solar:pen-bold" width={18} />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}
