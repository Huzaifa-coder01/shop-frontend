import { useRef, useState, useLayoutEffect } from 'react';

import Box from '@mui/material/Box';

// ----------------------------------------------------------------------
// Renders children at a fixed "desktop" width and scales them down to fit
// the container — used for live storefront previews in the admin.

export function ScaledPreview({ width = 1280, children, sx }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(0.4);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || typeof ResizeObserver === 'undefined') return undefined;

    const update = () => {
      const next = outer.clientWidth / width;
      setScale(next);
      setHeight(inner.scrollHeight * next);
    };
    const observer = new ResizeObserver(update);
    observer.observe(outer);
    observer.observe(inner);
    update();
    return () => observer.disconnect();
  }, [width]);

  return (
    <Box ref={outerRef} sx={{ position: 'relative', overflow: 'hidden', height, ...sx }}>
      <Box
        ref={innerRef}
        aria-hidden
        inert=""
        sx={{
          width,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          pointerEvents: 'none',
          userSelect: 'none',
          bgcolor: 'background.default',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
