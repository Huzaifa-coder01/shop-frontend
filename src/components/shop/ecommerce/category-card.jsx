import { memo } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import { RouterLink } from 'src/routes/components';

import { categoryHref } from 'src/features/products/catalog-pages';

import { Media } from '../common';

// ----------------------------------------------------------------------

function CategoryCardBase({ category, count }) {
  return (
    <CardActionArea
      component={RouterLink}
      href={categoryHref(category)}
      aria-label={`Shop ${category.name}${count != null ? `, ${count} products` : ''}`}
      sx={{
        borderRadius: 2,
        overflow: 'hidden',
        position: 'relative',
        '&:hover .category-media': { transform: 'scale(1.06)' },
      }}
    >
      <Media
        src={category.image}
        alt=""
        artwork={category.artwork}
        ratio="4 / 5"
        className="category-media"
        sx={{ transition: (theme) => theme.transitions.create('transform', { duration: 700 }) }}
      />
      <Box
        sx={{
          inset: 0,
          p: { xs: 1.5, md: 2.5 },
          display: 'flex',
          position: 'absolute',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          color: 'common.white',
          background: 'linear-gradient(180deg, rgba(48,12,19,0) 35%, rgba(48,12,19,0.85) 100%)',
        }}
      >
        <Typography variant="h5" component="h3" sx={{ fontFamily: (theme) => theme.typography.h3.fontFamily, fontSize: { xs: 17, md: 22 }, lineHeight: 1.2 }}>
          {category.name}
        </Typography>
        <Typography variant="caption" sx={{ color: 'secondary.lighter', display: { xs: 'none', sm: 'block' } }}>
          {category.description}
          {count != null && ` · ${count} styles`}
        </Typography>
      </Box>
    </CardActionArea>
  );
}

export const CategoryCard = memo(CategoryCardBase);
