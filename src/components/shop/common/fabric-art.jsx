import { memo, useId } from 'react';

import Box from '@mui/material/Box';

// ----------------------------------------------------------------------
// Generated fabric "photography" placeholder: a printed-textile pattern with a
// soft drape overlay. Used whenever a product/banner has no uploaded image.
// artwork: { base: '#hex', accent: '#hex', motif: 'floral' | 'paisley' | 'damask' | 'buti' | 'geometric' | 'stripes' }
// ----------------------------------------------------------------------

const TILE = 60;

const PETALS = [0, 72, 144, 216, 288];

function Floret({ x, y, scale = 1, accent, light }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {PETALS.map((r) => (
        <ellipse key={r} cx="0" cy="-8" rx="4.6" ry="8" fill={accent} opacity="0.82" transform={`rotate(${r})`} />
      ))}
      <circle r="3.4" fill={light} />
    </g>
  );
}

const MOTIFS = {
  floral: ({ accent, light }) => (
    <>
      <Floret x={30} y={30} accent={accent} light={light} />
      {[
        [0, 0],
        [60, 0],
        [0, 60],
        [60, 60],
      ].map(([x, y]) => (
        <Floret key={`${x}-${y}`} x={x} y={y} scale={0.55} accent={accent} light={light} />
      ))}
      <path d="M40 42 q8 2 10 10 q-8 -1 -10 -10z M20 18 q-8 -2 -10 -10 q8 1 10 10z" fill={accent} opacity="0.45" />
    </>
  ),
  paisley: ({ accent, light }) => (
    <>
      <path d="M22 50 C6 42 10 16 30 10 C48 5 54 24 43 31 C36 35 29 29 33 24" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 44 C14 38 16 22 28 18 C38 15 42 26 36 30" fill={accent} opacity="0.28" />
      {[
        [26, 34],
        [22, 28],
        [30, 24],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" fill={light} />
      ))}
      <circle cx="52" cy="52" r="2.2" fill={accent} opacity="0.6" />
      <circle cx="6" cy="8" r="1.6" fill={accent} opacity="0.6" />
    </>
  ),
  damask: ({ accent, light }) => (
    <>
      <path d="M30 4 C35 17 47 22 56 30 C47 38 35 43 30 56 C25 43 13 38 4 30 C13 22 25 17 30 4Z" fill={accent} opacity="0.42" />
      <path d="M30 16 C33 23 38 26 44 30 C38 34 33 37 30 44 C27 37 22 34 16 30 C22 26 27 23 30 16Z" fill="none" stroke={light} strokeWidth="1.2" opacity="0.9" />
      <circle cx="30" cy="30" r="3" fill={light} />
      <path d="M0 0 l4 4 M60 0 l-4 4 M0 60 l4 -4 M60 60 l-4 -4" stroke={accent} strokeWidth="1.5" opacity="0.5" />
    </>
  ),
  buti: ({ accent }) => (
    <>
      {[
        [15, 15],
        [45, 45],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} fill={accent}>
          <circle cx="0" cy="-4" r="2.6" />
          <circle cx="4" cy="0" r="2.6" />
          <circle cx="0" cy="4" r="2.6" />
          <circle cx="-4" cy="0" r="2.6" />
          <circle r="1.6" opacity="0.5" />
        </g>
      ))}
      <circle cx="45" cy="15" r="1.3" fill={accent} opacity="0.55" />
      <circle cx="15" cy="45" r="1.3" fill={accent} opacity="0.55" />
    </>
  ),
  geometric: ({ accent, light }) => (
    <>
      <rect x="0" y="0" width="60" height="60" fill="none" stroke={accent} strokeWidth="1" opacity="0.35" />
      <rect x="18" y="18" width="24" height="24" fill={accent} opacity="0.55" />
      <rect x="18" y="18" width="24" height="24" fill={accent} opacity="0.55" transform="rotate(45 30 30)" />
      <circle cx="30" cy="30" r="6" fill={light} />
      <circle cx="30" cy="30" r="2.5" fill={accent} />
      {[
        [0, 0],
        [60, 0],
        [0, 60],
        [60, 60],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill={accent} opacity="0.5" />
      ))}
    </>
  ),
  stripes: ({ accent, light }) => (
    <>
      <rect x="0" y="0" width="9" height="60" fill={accent} opacity="0.55" />
      <rect x="30" y="0" width="3" height="60" fill={accent} opacity="0.4" />
      {[10, 30, 50].map((cy) => (
        <circle key={cy} cx="45" cy={cy} r="2" fill={accent} opacity="0.6" />
      ))}
      <rect x="12" y="0" width="1.5" height="60" fill={light} opacity="0.7" />
    </>
  ),
};

function FabricArtBase({ artwork, label = 'Fabric pattern', width = 300, height = 400, sx, ...other }) {
  const id = useId().replace(/:/g, '');
  const { base = '#F3EAD8', accent = '#6B1F2B', motif = 'floral' } = artwork ?? {};
  const Motif = MOTIFS[motif] ?? MOTIFS.floral;
  const light = 'rgba(255,253,249,0.92)';

  return (
    <Box
      component="svg"
      role="img"
      aria-label={label}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      sx={{ width: 1, height: 1, display: 'block', ...sx }}
      {...other}
    >
      <defs>
        <pattern id={`${id}-p`} width={TILE} height={TILE} patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <Motif accent={accent} light={light} />
        </pattern>
        <linearGradient id={`${id}-d`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.28" stopColor="#000" stopOpacity="0.1" />
          <stop offset="0.46" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.68" stopColor="#000" stopOpacity="0.14" />
          <stop offset="0.84" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill={base} />
      <rect width={width} height={height} fill={`url(#${id}-p)`} />
      <rect width={width} height={height} fill={`url(#${id}-d)`} />
    </Box>
  );
}

export const FabricArt = memo(FabricArtBase);
