import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { BRAND, colorHex } from 'src/utils/constants';

// Zigzag "pinking shears" cut along the bottom edge, the way fabric swatches are trimmed
export const pinkedBottomSx = (tooth = 8) => {
  const mask = `conic-gradient(from -45deg at 50% calc(100% - 0.5px), #0000, #000 1deg 89deg, #0000 90deg) 50% 100% / ${tooth * 2}px 100% repeat-x`;
  return { mask, WebkitMask: mask };
};

function pinkedOutline(teeth = 6, depth = 7) {
  const span = 100 - depth * 2;
  const steps = teeth * 2;
  const along = (i) => depth + (span * i) / steps;
  const edge = (i) => (i % 2 ? 0 : depth);
  const range = Array.from({ length: steps }, (_, i) => i);
  const points = [
    ...range.map((i) => [along(i), edge(i)]),
    ...range.map((i) => [100 - edge(i), along(i)]),
    ...range.map((i) => [100 - along(i), 100 - edge(i)]),
    ...range.map((i) => [edge(i), 100 - along(i)]),
  ];
  return `polygon(${points.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(', ')})`;
}

const SWATCH_CLIP = pinkedOutline();

export function Swatch({ color, size = 32, sx }) {
  return (
    // The drop shadow outlines pale colours, which would otherwise vanish on white
    <Box component="span" aria-hidden sx={{ display: 'block', width: size, height: size, filter: 'drop-shadow(0 0 0.6px rgba(21, 27, 24, 0.7))', ...sx }}>
      <Box component="span" sx={{ display: 'block', width: 1, height: 1, bgcolor: colorHex(color), clipPath: SWATCH_CLIP }} />
    </Box>
  );
}

const DYE_DOTS = ['Maroon', 'Mustard', 'Emerald', 'Teal', 'Navy', 'Blush Pink'];

// The printed selvedge: mill name and dye registration dots along the edge of a bolt of cloth
export function Selvedge({ sx }) {
  return (
    <Box
      aria-hidden
      sx={{
        height: 36,
        display: 'flex',
        overflow: 'hidden',
        alignItems: 'center',
        userSelect: 'none',
        color: 'text.secondary',
        bgcolor: 'background.paper',
        borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}`,
        backgroundImage: (theme) => `radial-gradient(circle, ${theme.vars.palette.grey[400]} 1px, transparent 1.4px)`,
        backgroundSize: '10px 6px',
        backgroundRepeat: 'repeat-x',
        ...sx,
      }}
    >
      {Array.from({ length: 8 }, (_, i) => (
        <Stack key={i} direction="row" alignItems="center" spacing={2} sx={{ flexShrink: 0, pr: 5 }}>
          <Typography component="span" sx={{ fontFamily: (theme) => theme.typography.h1.fontFamily, fontSize: 13, whiteSpace: 'nowrap' }}>
            {BRAND.name}
          </Typography>
          <Stack direction="row" spacing={0.75}>
            {DYE_DOTS.map((dye) => (
              <Box key={dye} component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: colorHex(dye) }} />
            ))}
          </Stack>
        </Stack>
      ))}
    </Box>
  );
}
