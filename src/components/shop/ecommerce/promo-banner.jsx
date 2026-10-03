import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

import { Media, FabricArt, GoldDivider } from '../common';

// ----------------------------------------------------------------------
// Split promo: copy on a burgundy panel, photo on the side (never cropped
// across the outfit). `compact` is used for admin previews.
// ----------------------------------------------------------------------

export function PromoBanner({ banner, compact = false, disableLink = false, sx }) {
  if (!banner) return null;

  return (
    <Box
      component="section"
      aria-label={banner.title}
      sx={{
        display: 'grid',
        overflow: 'hidden',
        borderRadius: 3,
        color: 'common.white',
        bgcolor: 'primary.darker',
        gridTemplateColumns: compact ? '1.3fr 1fr' : { xs: 'minmax(0, 1fr)', md: '1.25fr 1fr' },
        ...sx,
      }}
    >
      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', order: compact ? 0 : { xs: 1, md: 0 } }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.12 }}>
          <FabricArt artwork={banner.artwork ?? { base: '#300C13', accent: '#D4B98A', motif: 'damask' }} width={900} height={500} label="" />
        </Box>

        <Stack spacing={compact ? 1 : 2} sx={{ position: 'relative', p: compact ? 2.5 : { xs: 3.5, md: 7 }, maxWidth: 560 }}>
          <Typography variant="overline" sx={{ color: 'secondary.light', letterSpacing: '0.24em' }}>
            Limited Time
          </Typography>
          <Typography variant={compact ? 'h5' : 'h2'} component="h2">
            {banner.title || 'Banner title'}
          </Typography>
          {!compact && <GoldDivider align="left" />}
          {banner.subtitle && (
            <Typography variant={compact ? 'caption' : 'body1'} sx={{ color: 'grey.300' }}>
              {banner.subtitle}
            </Typography>
          )}
          {banner.ctaText && (
            <Box sx={{ pt: compact ? 0.5 : 1 }}>
              <Button
                {...(!disableLink && { component: RouterLink, href: banner.ctaLink || '/' })}
                variant="contained"
                color="secondary"
                size={compact ? 'small' : 'large'}
                endIcon={<Iconify icon="eva:arrow-forward-fill" />}
              >
                {banner.ctaText}
              </Button>
            </Box>
          )}
        </Stack>
      </Box>

      <Media
        src={banner.image}
        alt=""
        artwork={banner.artwork}
        ratio="auto"
        sx={{
          minHeight: compact ? 180 : { xs: 260, md: 420 },
          '& img': { objectPosition: '50% 20%' },
        }}
      />
    </Box>
  );
}
