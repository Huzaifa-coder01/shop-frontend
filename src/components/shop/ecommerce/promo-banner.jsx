import dayjs from 'dayjs';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Media, pinkedBottomSx } from '../common';

export function PromoBanner({ banner, compact = false, disableLink = false, sx }) {
  if (!banner) return null;

  const endDate = banner.endDate && dayjs(banner.endDate).isValid() ? dayjs(banner.endDate).format('D MMMM') : null;

  return (
    <Box
      component="section"
      aria-label={banner.title}
      sx={{
        display: 'grid',
        overflow: 'hidden',
        borderRadius: 1,
        color: 'common.white',
        bgcolor: 'primary.main',
        gridTemplateColumns: compact ? '1.3fr 1fr' : { xs: 'minmax(0, 1fr)', md: '1fr 1fr' },
        ...sx,
      }}
    >
      <Stack justifyContent="center" alignItems="flex-start" spacing={compact ? 1 : 2} sx={{ p: compact ? 2.5 : { xs: 3, sm: 5, lg: 9 }, order: compact ? 0 : { xs: 1, md: 0 } }}>
        <Typography variant={compact ? 'h5' : 'h1'} component="h2" sx={{ textWrap: 'balance', ...(!compact && { fontSize: { xs: 32, sm: 40, md: 44, lg: 54 } }) }}>
          {banner.title || 'Banner title'}
        </Typography>
        {banner.subtitle && (
          <Typography variant={compact ? 'caption' : 'body1'} sx={{ maxWidth: 440, color: 'rgba(255, 255, 255, 0.84)' }}>
            {banner.subtitle}
          </Typography>
        )}
        {banner.ctaText && (
          <Stack direction="row" alignItems="center" flexWrap="wrap" useFlexGap spacing={2} sx={{ pt: compact ? 0.5 : 1 }}>
            <Button
              {...(!disableLink && { component: RouterLink, href: banner.ctaLink || '/' })}
              variant="contained"
              size={compact ? 'small' : 'large'}
              sx={{ bgcolor: 'common.white', color: 'grey.900', '&:hover': { bgcolor: 'grey.200' } }}
            >
              {banner.ctaText}
            </Button>
            {endDate && !compact && (
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.84)' }}>
                Ends {endDate}
              </Typography>
            )}
          </Stack>
        )}
      </Stack>

      <Media
        src={banner.image}
        alt=""
        artwork={banner.artwork}
        ratio="auto"
        sx={{
          bgcolor: 'transparent',
          minHeight: compact ? 180 : { xs: 280, sm: 360, md: 480 },
          '& img, & > svg': { position: 'absolute', inset: 0 },
          '& img': { objectPosition: '50% 20%' },
          ...(!compact && { [`@media (max-width: 899.95px)`]: pinkedBottomSx(7) }),
        }}
      />
    </Box>
  );
}
