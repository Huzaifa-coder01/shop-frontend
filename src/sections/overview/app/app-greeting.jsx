import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { useMockedUser } from 'src/auth/hooks';

// ----------------------------------------------------------------------

export function AppGreeting() {
  const { user } = useMockedUser();

  const getGreeting = () => {
    if (!user) return 'Hello, Admin!';

    const name = user?.basicInfo?.name || '';

    return `Hello,${name ? ` ${name}` : ''}!`;
  };

  return (
    <Box>
      <Typography variant="h4">{getGreeting()}</Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Platform overview — check out the latest updates and statistics.
      </Typography>
    </Box>
  );
}
