import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { Media, FabricArt, GoldDivider } from 'src/components/shop/common';

const SWATCHES = [
  { base: '#6B1F2B', accent: '#D4B98A', motif: 'damask' },
  { base: '#F2D7D9', accent: '#6B1F2B', motif: 'floral' },
  { base: '#1F5E4B', accent: '#D4B98A', motif: 'paisley' },
];

const HIGHLIGHTS = [
  { value: '25+', label: 'Years of trust' },
  { value: '7', label: 'Premium fabrics' },
  { value: 'COD', label: 'Nationwide' },
];

const frameSx = {
  borderRadius: 3,
  overflow: 'hidden',
  border: '6px solid',
  borderColor: 'background.paper',
  boxShadow: (theme) => theme.customShadows.z24,
};

function HeroVisual({ image, gallery = [], alt }) {
  if (image) {
    const [left, right] = gallery;
    return (
      <Box sx={{ position: 'relative', width: 1, maxWidth: 560, mx: 'auto', px: { xs: 4, sm: 8 }, py: 2 }}>
        {left && (
          <Box sx={{ ...frameSx, position: 'absolute', left: 0, top: '14%', width: '36%', transform: 'rotate(-5deg)', zIndex: 1 }}>
            <Media src={left} alt="" ratio="3 / 4" />
          </Box>
        )}
        {right && (
          <Box sx={{ ...frameSx, position: 'absolute', right: 0, bottom: '8%', width: '36%', transform: 'rotate(5deg)', zIndex: 1 }}>
            <Media src={right} alt="" ratio="3 / 4" />
          </Box>
        )}
        <Box sx={{ ...frameSx, position: 'relative', zIndex: 2, mx: 'auto', width: { xs: '78%', sm: '70%' } }}>
          <Media src={image} alt={alt} ratio="4 / 5" loading="eager" />
        </Box>
        <Box
          sx={{
            position: 'absolute',
            zIndex: 3,
            left: { xs: 0, sm: 16 },
            bottom: 24,
            px: 2,
            py: 1.25,
            borderRadius: 2,
            bgcolor: 'background.paper',
            boxShadow: (theme) => theme.customShadows.z16,
            borderLeft: '3px solid',
            borderColor: 'secondary.main',
          }}
        >
          <Typography variant="overline" sx={{ color: 'secondary.dark', display: 'block', lineHeight: 1.6 }}>
            Just In
          </Typography>
          <Typography variant="subtitle2">Lawn & Chiffon Edit</Typography>
        </Box>
      </Box>
    );
  }

  // Layered fabric swatches — an editorial "fabric bolt" composition
  return (
    <Box role="img" aria-label="Folded premium fabrics in maroon, blush and emerald" sx={{ position: 'relative', aspectRatio: '4 / 5', width: 1, maxWidth: 520, mx: 'auto' }}>
      {SWATCHES.map((artwork, index) => (
        <Box
          key={artwork.motif}
          sx={{
            position: 'absolute',
            width: '62%',
            height: '78%',
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: (theme) => theme.customShadows.z24,
            border: '6px solid',
            borderColor: 'background.paper',
            ...[
              { top: 0, left: 0, transform: 'rotate(-6deg)', zIndex: 1 },
              { top: '6%', right: 0, transform: 'rotate(5deg)', zIndex: 2 },
              { bottom: 0, left: '19%', transform: 'rotate(-1deg)', zIndex: 3 },
            ][index],
          }}
        >
          <FabricArt artwork={artwork} label="" aria-hidden />
        </Box>
      ))}
      <Box
        sx={{
          position: 'absolute',
          zIndex: 4,
          right: { xs: 8, md: -8 },
          bottom: '10%',
          px: 2.5,
          py: 1.5,
          borderRadius: 2,
          bgcolor: 'background.paper',
          boxShadow: (theme) => theme.customShadows.z16,
          borderLeft: '3px solid',
          borderColor: 'secondary.main',
        }}
      >
        <Typography variant="overline" sx={{ color: 'secondary.dark' }}>
          New Season
        </Typography>
        <Typography variant="subtitle1">Lawn & Chiffon Edit</Typography>
      </Box>
    </Box>
  );
}

export function HomeHero({ content }) {
  return (
    <Box
      component="section"
      aria-labelledby="hero-heading"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'background.neutral',
        background: (theme) => `radial-gradient(circle at 85% 20%, ${theme.vars.palette.secondary.lighter} 0%, transparent 45%), ${theme.vars.palette.background.neutral}`,
      }}
    >
      <Container maxWidth="xl" sx={{ py: { xs: 5, md: 10 } }}>
        <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" spacing={{ xs: 5, md: 8 }}>
          <Stack spacing={3} sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' }, alignItems: { xs: 'center', md: 'flex-start' } }}>
            {content.eyebrow && (
              <Typography variant="overline" sx={{ color: 'secondary.dark', letterSpacing: '0.28em' }}>
                {content.eyebrow}
              </Typography>
            )}
            <Typography id="hero-heading" variant="h1" sx={{ color: 'primary.main', maxWidth: 560 }}>
              {content.headline}
            </Typography>
            <GoldDivider align={{ xs: 'center', md: 'left' }} />
            <Typography variant="h6" component="p" sx={{ color: 'text.secondary', fontWeight: 400, maxWidth: 460 }}>
              {content.subtext}
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1, width: { xs: 1, sm: 'auto' } }}>
              {content.ctaText && (
                <Button
                  component={RouterLink}
                  href={content.ctaLink || '/products'}
                  size="large"
                  variant="contained"
                  color="primary"
                  endIcon={<Iconify icon="eva:arrow-forward-fill" />}
                  sx={{ px: 4, height: 52 }}
                >
                  {content.ctaText}
                </Button>
              )}
              {content.secondaryCtaText && (
                <Button component={RouterLink} href={content.secondaryCtaLink || '/products'} size="large" variant="outlined" color="primary" sx={{ px: 4, height: 52 }}>
                  {content.secondaryCtaText}
                </Button>
              )}
            </Stack>

            <Stack direction="row" spacing={{ xs: 3, sm: 5 }} sx={{ pt: 3 }}>
              {HIGHLIGHTS.map((item) => (
                <Box key={item.label}>
                  <Typography variant="h4" component="p" sx={{ color: 'primary.main' }}>
                    {item.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Stack>

          <Box sx={{ flex: 1, width: 1, maxWidth: { xs: 380, md: 'none' } }}>
            <HeroVisual image={content.image} gallery={content.gallery} alt="Model wearing an ivory embroidered 3 piece suit with chiffon dupatta" />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
