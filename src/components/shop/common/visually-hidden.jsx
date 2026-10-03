import Box from '@mui/material/Box';

// ----------------------------------------------------------------------
// Text for screen readers only.

export const visuallyHiddenSx = {
  border: 0,
  margin: -1,
  padding: 0,
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  position: 'absolute',
  whiteSpace: 'nowrap',
  clip: 'rect(0 0 0 0)',
};

export function VisuallyHidden({ children, component = 'span' }) {
  return (
    <Box component={component} sx={visuallyHiddenSx}>
      {children}
    </Box>
  );
}
