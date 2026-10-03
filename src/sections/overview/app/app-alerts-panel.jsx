import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';

import { useRouter } from 'src/routes/hooks';

import { varAlpha } from 'src/theme/styles';
import { fNumber } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';

function AlertTile({ item, onClick }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        p: 2.5,
        height: 1,
        display: 'flex',
        cursor: 'pointer',
        borderRadius: 1.5,
        flexDirection: 'column',
        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
        transition: (theme) => theme.transitions.create(['box-shadow', 'border-color']),
        '&:hover': {
          borderColor: `${item.severity}.main`,
          boxShadow: (theme) => theme.customShadows?.z8,
        },
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          flexShrink: 0,
          display: 'flex',
          borderRadius: '50%',
          alignItems: 'center',
          justifyContent: 'center',
          color: `${item.severity}.dark`,
          bgcolor: (theme) => varAlpha(theme.vars.palette[item.severity].mainChannel, 0.16),
        }}
      >
        <Iconify icon={item.icon} width={22} />
      </Box>

      <Box sx={{ mt: 2, mb: 2.5 }}>
        <Box sx={{ typography: 'subtitle2', mb: 0.5 }}>{item.title}</Box>
        <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{item.subtitle}</Box>
      </Box>

      <Box
        sx={{
          mt: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ typography: 'h4' }}>{fNumber(item.count)}</Box>
        <IconButton size="small" sx={{ color: `${item.severity}.main` }}>
          <Iconify icon="eva:arrow-ios-forward-fill" width={18} />
        </IconButton>
      </Box>
    </Box>
  );
}

export function AppAlertsPanel({ title, subheader, list, action, ...other }) {
  const router = useRouter();

  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} action={action} sx={{ mb: 2 }} />

      <Box
        sx={{
          p: 3,
          pt: 0,
          gap: 2,
          display: 'grid',
          alignItems: 'stretch',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(5, 1fr)',
          },
        }}
      >
        {list.map((item) => (
          <AlertTile key={item.key} item={item} onClick={() => router.push(item.path)} />
        ))}
      </Box>
    </Card>
  );
}
