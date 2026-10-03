import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const toJustify = (align) => (align === 'center' ? 'center' : 'flex-start');

/** align: 'center' | 'left' | responsive object ({ xs: 'center', md: 'left' }) */
export function GoldDivider({ align = 'center', sx }) {
  const justify = typeof align === 'object' ? Object.fromEntries(Object.entries(align).map(([bp, v]) => [bp, toJustify(v)])) : toJustify(align);

  return (
    <Stack direction="row" alignItems="center" justifyContent={justify} spacing={1} aria-hidden sx={sx}>
      <Box sx={{ width: 36, height: '1px', bgcolor: 'secondary.main' }} />
      <Box sx={{ width: 6, height: 6, bgcolor: 'secondary.main', transform: 'rotate(45deg)' }} />
      <Box sx={{ width: 36, height: '1px', bgcolor: 'secondary.main' }} />
    </Stack>
  );
}

export function SectionHeading({ id, title, subtitle, eyebrow, align = 'center', actionLabel, actionHref, component = 'h2', sx }) {
  const centered = align === 'center' && !actionHref;

  return (
    <Stack
      direction={{ xs: 'column', sm: centered ? 'column' : 'row' }}
      alignItems={centered ? 'center' : { xs: 'flex-start', sm: 'flex-end' }}
      justifyContent="space-between"
      spacing={2}
      sx={{ mb: { xs: 3, md: 5 }, textAlign: centered ? 'center' : 'left', ...sx }}
    >
      <Box>
        {eyebrow && (
          <Typography variant="overline" sx={{ color: 'secondary.dark', letterSpacing: '0.2em', display: 'block', mb: 1 }}>
            {eyebrow}
          </Typography>
        )}
        <Typography id={id} variant="h3" component={component}>
          {title}
        </Typography>
        <GoldDivider align={centered ? 'center' : 'left'} sx={{ my: 1.5 }} />
        {subtitle && (
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 560, mx: centered ? 'auto' : 0 }}>
            {subtitle}
          </Typography>
        )}
      </Box>

      {actionHref && (
        <Button component={RouterLink} href={actionHref} color="primary" endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />} sx={{ flexShrink: 0 }}>
          {actionLabel ?? 'View all'}
        </Button>
      )}
    </Stack>
  );
}
