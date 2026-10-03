import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

import { Media, GoldDivider } from '../common';

// ----------------------------------------------------------------------
// Tall editorial banner for a collection (used on the home page & listings).
// ----------------------------------------------------------------------

export function CollectionCard({ collection, eyebrow, title, description, href, ctaLabel = 'Shop Collection', chips = [], minHeight = { xs: 340, md: 380 }, sx }) {
  return (
    <Box sx={{ position: 'relative', height: 1, minHeight, borderRadius: 2, overflow: 'hidden', ...sx }}>
      <Media src={collection?.coverImage} alt="" artwork={collection?.artwork} ratio="auto" sx={{ position: 'absolute', inset: 0 }} />
      <Box
        sx={{
          inset: 0,
          position: 'absolute',
          background: 'linear-gradient(200deg, rgba(48,12,19,0.05) 10%, rgba(48,12,19,0.88) 85%)',
        }}
      />
      <Stack justifyContent="flex-end" spacing={1.5} sx={{ position: 'relative', height: 1, minHeight, p: { xs: 3, md: 4 }, color: 'common.white' }}>
        {eyebrow && (
          <Typography variant="overline" sx={{ color: 'secondary.light', letterSpacing: '0.2em' }}>
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h3" component="h3">
          {title ?? collection?.name}
        </Typography>
        <GoldDivider align="left" />
        <Typography variant="body2" sx={{ color: 'grey.300', maxWidth: 380 }}>
          {description ?? collection?.description}
        </Typography>
        {!!chips.length && (
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {chips.map((chip) => (
              <Chip
                key={chip.label}
                label={chip.label}
                component={RouterLink}
                href={chip.href}
                clickable
                size="small"
                variant="outlined"
                sx={{ color: 'common.white', borderColor: 'rgba(212,185,138,0.6)', '&:hover': { bgcolor: 'rgba(212,185,138,0.2)' } }}
              />
            ))}
          </Stack>
        )}
        {href && (
          <Box sx={{ pt: 1 }}>
            <Button component={RouterLink} href={href} variant="contained" color="secondary" endIcon={<Iconify icon="eva:arrow-forward-fill" />}>
              {ctaLabel}
            </Button>
          </Box>
        )}
      </Stack>
    </Box>
  );
}
