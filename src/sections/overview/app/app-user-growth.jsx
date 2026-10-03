import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { useTheme } from '@mui/material/styles';

import { USER_GROWTH_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

// ----------------------------------------------------------------------

export function AppUserGrowth() {
  const theme = useTheme();

  const maxValue = Math.max(...USER_GROWTH_DATA.series.flatMap((item) => item.data), 1);

  return (
    <Card>
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">New User Growth by Role</Typography>

        <Typography variant="body2" color="text.secondary">
          New registrations across the platform
        </Typography>

        <Stack spacing={3} sx={{ mt: 4 }}>
          {USER_GROWTH_DATA.series.map((role) => {
            const total = role.data.reduce((sum, value) => sum + value, 0);

            const roleColor = role.color?.includes('.') ? role.color : theme.vars.palette.primary.main;

            return (
              <Box key={role.name}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="subtitle2">{role.name}</Typography>

                  <Typography variant="subtitle2">{formatNumber(total)}</Typography>
                </Stack>

                <Stack
                  direction="row"
                  spacing={0.5}
                  alignItems="flex-end"
                  sx={{
                    mt: 1,
                    height: 65,
                  }}
                >
                  {role.data.map((value, index) => (
                    <Tooltip key={`${role.name}-${index}`} title={`${USER_GROWTH_DATA.categories[index]}: ${value}`}>
                      <Box
                        sx={{
                          flex: 1,
                          minWidth: 8,
                          height: `${Math.max((value / maxValue) * 100, 5)}%`,
                          borderRadius: 0.5,
                          bgcolor: roleColor,
                          cursor: 'pointer',
                        }}
                      />
                    </Tooltip>
                  ))}
                </Stack>
              </Box>
            );
          })}
        </Stack>

        <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
          {USER_GROWTH_DATA.categories.map((item) => (
            <Typography key={item} variant="caption" color="text.secondary">
              {item}
            </Typography>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
