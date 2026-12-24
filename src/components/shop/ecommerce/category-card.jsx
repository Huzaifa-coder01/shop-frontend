import { memo } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { categoryHref } from 'src/features/products/catalog-pages';

import { Media } from '../common';

function CategoryCardBase({ category, count, sx }) {
  return (
    <Link
      component={RouterLink}
      href={categoryHref(category)}
      color="inherit"
      underline="none"
      aria-label={`Shop ${category.name}${count != null ? `, ${count} styles` : ''}`}
      sx={{
        display: 'block',
        '& .category-media img, & .category-media svg': { transition: (theme) => theme.transitions.create('transform', { duration: 500 }) },
        '&:hover .category-media img, &:hover .category-media svg': { transform: 'scale(1.04)' },
        '&:hover .category-name': { textDecoration: 'underline', textUnderlineOffset: 3 },
        ...sx,
      }}
    >
      <Media src={category.image} alt="" artwork={category.artwork} ratio="4 / 5" className="category-media" sx={{ borderRadius: 1 }} />
      <Box sx={{ pt: 1.25 }}>
        <Typography component="h3" className="category-name" variant="body2" sx={{ fontWeight: 500, lineHeight: 1.35 }}>
          {category.name}
        </Typography>
        {count != null && (
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {count} {count === 1 ? 'style' : 'styles'}
          </Typography>
        )}
      </Box>
    </Link>
  );
}

export const CategoryCard = memo(CategoryCardBase);
