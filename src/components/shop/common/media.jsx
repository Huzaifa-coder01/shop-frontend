import Box from '@mui/material/Box';

import { FabricArt } from './fabric-art';

// ----------------------------------------------------------------------
// Image with an aspect-ratio box. Falls back to generated fabric artwork.
// `hoverSrc` cross-fades on parent hover (parent needs the `media-hover` class).
// ----------------------------------------------------------------------

export function Media({ src, hoverSrc, alt, artwork, ratio = '3 / 4', loading = 'lazy', sx, children, ...other }) {
  return (
    <Box sx={{ position: 'relative', aspectRatio: ratio, overflow: 'hidden', bgcolor: 'background.neutral', ...sx }} {...other}>
      {src ? (
        <Box component="img" src={src} alt={alt} loading={loading} decoding="async" sx={{ width: 1, height: 1, objectFit: 'cover', display: 'block' }} />
      ) : (
        <FabricArt artwork={artwork} label={alt} />
      )}

      {hoverSrc && (
        <Box
          component="img"
          src={hoverSrc}
          alt=""
          aria-hidden
          loading="lazy"
          sx={{
            inset: 0,
            width: 1,
            height: 1,
            opacity: 0,
            objectFit: 'cover',
            position: 'absolute',
            transition: (theme) => theme.transitions.create('opacity'),
            '.media-hover:hover &': { opacity: 1 },
          }}
        />
      )}

      {children}
    </Box>
  );
}

/** Convenience wrapper for products */
export function ProductMedia({ product, ratio, sx, children, ...other }) {
  return (
    <Media
      src={product.images?.[0]}
      hoverSrc={product.images?.[1]}
      alt={`${product.name} – ${product.fabricType} ${product.suitType}`}
      artwork={product.artwork}
      ratio={ratio}
      sx={sx}
      {...other}
    >
      {children}
    </Media>
  );
}
