import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { useLayoutSection } from 'src/features/homepage/use-homepage';

// ----------------------------------------------------------------------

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
    <Box component="aside" aria-label="Store announcements" sx={{ bgcolor: 'primary.darker', color: 'secondary.lighter', py: 0.9, px: 2 }}>
      {/* Desktop: all messages inline */}
      <Stack direction="row" justifyContent="center" alignItems="center" spacing={2} sx={{ display: { xs: 'none', md: 'flex' } }}>
        {messages.map((message, i) => (
          <Stack key={message} direction="row" alignItems="center" spacing={2}>
            {i > 0 && <Box aria-hidden sx={{ width: 4, height: 4, bgcolor: 'secondary.main', transform: 'rotate(45deg)' }} />}
            <Typography variant="caption" sx={{ letterSpacing: '0.08em', fontWeight: 500 }}>
              {message}
            </Typography>
          </Stack>
        ))}
      </Stack>

      {/* Mobile: rotate one message at a time */}
      <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} sx={{ display: { xs: 'flex', md: 'none' }, minHeight: 18 }} aria-live="polite">
        <Iconify icon="solar:star-shine-bold" width={12} sx={{ color: 'secondary.main' }} />
        <Fade in key={index} timeout={500}>
          <Typography variant="caption" noWrap sx={{ letterSpacing: '0.04em', fontWeight: 500 }}>
            {messages[index % messages.length]}
          </Typography>
        </Fade>
      </Stack>
    </Box>
  );
}
