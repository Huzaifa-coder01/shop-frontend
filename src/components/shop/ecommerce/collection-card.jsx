import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Media } from '../common';

export function CollectionCard({ collection, title, description, href, ctaLabel = 'Shop collection', minHeight = { xs: 360, md: 420 }, sx }) {
  return (
    <Box sx={{ position: 'relative', height: 1, minHeight, borderRadius: 1, overflow: 'hidden', ...sx }}>
      <Media src={collection?.coverImage} alt="" artwork={collection?.artwork} ratio="auto" sx={{ position: 'absolute', inset: 0, '& img': { objectPosition: '50% 20%' } }} />
      <Box sx={{ inset: 0, position: 'absolute', background: 'linear-gradient(180deg, rgba(8, 20, 16, 0) 35%, rgba(8, 20, 16, 0.82) 100%)' }} />
      <Stack justifyContent="flex-end" alignItems="flex-start" spacing={1} sx={{ position: 'relative', height: 1, minHeight, p: { xs: 2.5, md: 3.5 }, color: 'common.white' }}>
        {title && (
          <Typography variant="h3" component="h3">
            {title}
          </Typography>
        )}
        <Typography variant="body2" sx={{ maxWidth: 380, color: 'rgba(255, 255, 255, 0.88)' }}>
          {description ?? collection?.description}
        </Typography>
        {href && (
          <Button
            component={RouterLink}
            href={href}
            variant="contained"
            sx={{ mt: '16px !important', bgcolor: 'common.white', color: 'grey.900', '&:hover': { bgcolor: 'grey.200' } }}
          >
            {ctaLabel}
          </Button>
        )}
      </Stack>
    </Box>
  );
}
