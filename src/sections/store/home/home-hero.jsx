import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { keyframes } from '@mui/system';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Media, pinkedBottomSx } from 'src/components/shop/common';

// Shown until a hero photo is set in the admin panel
const FALLBACK_LENGTHS = [
  { artwork: { base: '#12493B', accent: '#A7D3BE', motif: 'damask' } },
  { artwork: { base: '#F2D7D9', accent: '#6B1F2B', motif: 'floral' } },
  { artwork: { base: '#1E2A4A', accent: '#8DB7D6', motif: 'paisley' } },
];

const COLUMNS = { 1: '1fr', 2: '1.7fr 1fr', 3: '2.1fr 1fr 1fr' };
// Whole pixels: a fractional height leaves a hairline under the pinked edge
const HANG_HEIGHTS = { xs: 300, sm: 460, md: 560, lg: 640 };
const drop = (ratio) => Object.fromEntries(Object.entries(HANG_HEIGHTS).map(([key, height]) => [key, Math.round(height * ratio)]));
const DROPS = [drop(1), drop(0.82), drop(0.64)];

const unroll = keyframes`
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
`;

// Lengths of cloth hung side by side, each with a pinked edge, like the display rail in a fabric shop
function HangingLengths({ lengths, alt }) {
  return (
    <Box sx={{ display: 'grid', gap: { xs: 1, sm: 1.5, md: 2 }, gridTemplateColumns: COLUMNS[lengths.length], alignItems: 'start' }}>
      {lengths.map((length, index) => (
        <Box
          key={length.src ?? index}
          sx={{
            minWidth: 0,
            height: DROPS[index],
            ...pinkedBottomSx(8),
            '@media (prefers-reduced-motion: no-preference)': { animation: `${unroll} 900ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 120}ms both` },
          }}
        >
          <Media src={length.src} artwork={length.artwork} alt={index === 0 ? alt : ''} ratio="auto" loading="eager" sx={{ height: 1, '& img': { objectPosition: '50% 25%' } }} />
        </Box>
      ))}
    </Box>
  );
}

export function HomeHero({ content }) {
  const photos = [content.image, ...(content.gallery ?? [])].filter(Boolean).slice(0, 3);
  const lengths = content.image ? photos.map((src) => ({ src })) : FALLBACK_LENGTHS;

  return (
    <Box component="section" aria-labelledby="hero-heading" sx={{ bgcolor: 'background.neutral' }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'grid', columnGap: { md: 6, lg: 10 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 7fr)' } }}>
          <Stack spacing={{ xs: 2, md: 3 }} justifyContent="center" alignItems="flex-start" sx={{ order: { xs: 1, md: 0 }, pt: { xs: 3, md: 6 }, pb: { xs: 5, md: 8 } }}>
            <div>
              {content.eyebrow && (
                <Typography variant="body1" sx={{ mb: 1, color: 'primary.main', fontWeight: 500 }}>
                  {content.eyebrow}
                </Typography>
              )}
              <Typography id="hero-heading" variant="h1" sx={{ textWrap: 'balance' }}>
                {content.headline}
              </Typography>
            </div>
            <Typography variant="body1" sx={{ maxWidth: 420, color: 'text.secondary', fontSize: { xs: 16, md: 18 } }}>
              {content.subtext}
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} flexWrap={{ sm: 'wrap' }} useFlexGap spacing={1.5} sx={{ pt: 1, width: { xs: 1, sm: 'auto' } }}>
              {content.ctaText && (
                <Button component={RouterLink} href={content.ctaLink || '/products'} size="large" variant="contained" color="primary" sx={{ height: 52, whiteSpace: 'nowrap' }}>
                  {content.ctaText}
                </Button>
              )}
              {content.secondaryCtaText && (
                <Button component={RouterLink} href={content.secondaryCtaLink || '/products'} size="large" variant="outlined" sx={{ height: 52, whiteSpace: 'nowrap' }}>
                  {content.secondaryCtaText}
                </Button>
              )}
            </Stack>
          </Stack>

          <Box sx={{ pb: { md: 6 } }}>
            <HangingLengths lengths={lengths} alt="Model wearing an ivory embroidered 3 piece suit with chiffon dupatta" />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
