import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import CardHeader from '@mui/material/CardHeader';

import { varAlpha } from 'src/theme/styles';
import { fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

function ActivityRow({ item }) {
  return (
    <Stack direction="row" spacing={2} sx={{ px: 3, py: 1.5 }}>
      <Box
        sx={{
          width: 36,
          height: 36,
          flexShrink: 0,
          display: 'flex',
          borderRadius: '50%',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'text.secondary',
          bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500Channel'], 0.12),
        }}
      >
        <Iconify icon={item.icon} width={18} />
      </Box>

      <Box sx={{ minWidth: 0, flexGrow: 1 }}>
        <Box sx={{ typography: 'body2' }}>{item.message}</Box>
        <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{fToNow(item.timestamp)} ago</Box>
      </Box>
    </Stack>
  );
}

export function AppRecentActivity({ title, subheader, list, ...other }) {
  return (
    <Card sx={{ height: 1 }} {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 1 }} />

      <Scrollbar sx={{ maxHeight: 420 }}>
        <Stack divider={<Box sx={{ borderBottom: (theme) => `dashed 1px ${theme.vars.palette.divider}` }} />}>
          {list.map((item) => (
            <ActivityRow key={item._id} item={item} />
          ))}
        </Stack>
      </Scrollbar>
    </Card>
  );
}
