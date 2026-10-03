import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function CurrencyTableRow({ row, onEdit }) {
  return (
    <TableRow hover>
      <TableCell>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            variant="rounded"
            sx={{
              bgcolor: row.isDefault ? 'primary.main' : 'grey.200',
              color: row.isDefault ? 'common.white' : 'black',
              fontSize: 14,
            }}
          >
            {row.code.slice(0, 2)}
          </Avatar>

          <Stack spacing={0.25}>
            <Typography variant="subtitle2">{row.name}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {row.code}
            </Typography>
          </Stack>
        </Stack>
      </TableCell>

      <TableCell>
        <Typography variant="subtitle2">{row.symbol}</Typography>
      </TableCell>

      <TableCell align="center">
        <Chip label={row.enabled ? 'Enabled' : 'Disabled'} size="small" color={row.enabled ? 'success' : 'error'} variant="soft" />
      </TableCell>

      <TableCell align="center">
        <Chip label={row.isDefault ? 'Default' : 'Secondary'} size="small" color={row.isDefault ? 'primary' : 'default'} variant={row.isDefault ? 'soft' : 'outlined'} />
      </TableCell>

      <TableCell align="center">
        <IconButton color="default" size="small" onClick={() => onEdit(row)}>
          <Iconify icon="solar:pen-bold" width={18} />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}
