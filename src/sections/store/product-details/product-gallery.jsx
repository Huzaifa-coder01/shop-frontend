import { useState } from 'react';

import Box from '@mui/material/Box';
import ImageList from '@mui/material/ImageList';
import ButtonBase from '@mui/material/ButtonBase';
import ImageListItem from '@mui/material/ImageListItem';

import { useResponsive } from 'src/hooks/use-responsive';

import { Media } from 'src/components/shop/common';

function buildSlides(product) {
  if (product.images?.length) {
    const photos = product.images.map((src, index) => ({ key: `img-${index}`, src, alt: `${product.name} – image ${index + 1}` }));
    return [...photos, { key: 'img-detail', src: product.images[0], alt: `${product.name} – fabric close-up`, zoom: 2, origin: '50% 38%' }];
  }
  const { artwork = {} } = product;
  return [
    { key: 'front', artwork, alt: `${product.name} – shirt print` },
    { key: 'detail', artwork, alt: `${product.name} – fabric close-up`, zoom: 2.2 },
    {
      key: 'dupatta',
      artwork: { ...artwork, base: artwork.accent, accent: artwork.base },
      alt: `${product.name} – ${product.suitType === '3 Piece' ? 'dupatta' : 'trouser'} colourway`,
    },
  ];
}

export function ProductGallery({ product }) {
  const slides = buildSlides(product);
  const [index, setIndex] = useState(0);
  const vertical = useResponsive('up', 'sm');
  const active = slides[Math.min(index, slides.length - 1)];

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row-reverse' }, gap: 1.5 }}>
      <Box sx={{ flexGrow: 1, borderRadius: 1, overflow: 'hidden' }}>
        <Media
          key={active.key}
          src={active.src}
          artwork={active.artwork}
          alt={active.alt}
          ratio="4 / 5"
          sx={{ '& img, & svg': active.zoom ? { transform: `scale(${active.zoom})`, transformOrigin: active.origin ?? 'center' } : undefined }}
        />
      </Box>

      {slides.length > 1 && (
        <ImageList
          cols={vertical ? 1 : Math.max(slides.length, 5)}
          gap={10}
          aria-label="Product images"
          sx={{ m: 0, flexShrink: 0, width: { xs: 'auto', sm: 84 }, alignContent: 'start', p: 0.5 }}
        >
          {slides.map((slide, i) => (
            <ImageListItem key={slide.key}>
              <ButtonBase
                onClick={() => setIndex(i)}
                aria-label={`Show ${slide.alt}`}
                aria-pressed={i === index}
                sx={{
                  width: 1,
                  borderRadius: 1,
                  overflow: 'hidden',
                  outline: '2px solid',
                  outlineOffset: 2,
                  outlineColor: i === index ? 'primary.main' : 'transparent',
                  opacity: i === index ? 1 : 0.7,
                  '&:hover': { opacity: 1 },
                }}
              >
                <Media
                  src={slide.src}
                  artwork={slide.artwork}
                  alt=""
                  ratio="1 / 1"
                  sx={{ width: 1, '& img, & svg': slide.zoom ? { transform: `scale(${slide.zoom})`, transformOrigin: slide.origin ?? 'center' } : undefined }}
                />
              </ButtonBase>
            </ImageListItem>
          ))}
        </ImageList>
      )}
    </Box>
  );
}
