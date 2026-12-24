import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useLayoutSection } from 'src/features/homepage/use-homepage';

const ROTATE_MS = 4500;

export function AnnouncementBar() {
  const section = useLayoutSection('announcement');
  const messages = section?.content?.messages?.filter(Boolean) ?? [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (messages.length < 2) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), ROTATE_MS);
    return () => clearInterval(timer);
  }, [messages.length]);

  if (!messages.length) return null;

  return (
    <Box component="aside" aria-label="Store announcements" sx={{ bgcolor: 'primary.main', color: 'common.white', py: 1, px: 2 }}>
      <Stack direction="row" justifyContent="center" spacing={6} sx={{ display: { xs: 'none', md: 'flex' } }}>
        {messages.map((message) => (
          <Typography key={message} variant="body2" sx={{ fontSize: 13, lineHeight: 1.4 }}>
            {message}
          </Typography>
        ))}
      </Stack>

      <Stack direction="row" justifyContent="center" sx={{ display: { xs: 'flex', md: 'none' } }} aria-live="polite">
        <Fade in key={index} timeout={500}>
          <Typography variant="body2" noWrap sx={{ fontSize: 13, lineHeight: 1.4 }}>
            {messages[index % messages.length]}
          </Typography>
        </Fade>
      </Stack>
    </Box>
  );
}
