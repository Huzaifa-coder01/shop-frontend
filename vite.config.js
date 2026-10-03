import path from 'path';
import checker from 'vite-plugin-checker';
import { loadEnv, defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// ----------------------------------------------------------------------

const PORT = 3030;

const env = loadEnv('all', process.cwd());

// Everything the (lazy-loaded) store & admin pages import. Pre-bundling them up
// front stops Vite re-optimizing mid-session, which otherwise leaves an open tab
// with two copies of @emotion/MUI ("theme is undefined" crashes).
const MUI_COMPONENTS = [
  'Accordion', 'AccordionDetails', 'AccordionSummary', 'Alert', 'AppBar', 'Autocomplete', 'Avatar', 'AvatarGroup',
  'Badge', 'BottomNavigation', 'BottomNavigationAction', 'Box', 'Breadcrumbs', 'Button', 'ButtonBase', 'Card',
  'CardActionArea', 'CardContent', 'Checkbox', 'Chip', 'CircularProgress', 'Collapse', 'Container', 'Dialog',
  'DialogActions', 'DialogContent', 'DialogTitle', 'Divider', 'Drawer', 'Fab', 'Fade', 'FormControlLabel', 'FormGroup',
  'FormHelperText', 'GlobalStyles', 'IconButton', 'ImageList', 'ImageListItem', 'InputAdornment', 'LinearProgress',
  'Link', 'List', 'ListItemButton', 'ListItemIcon', 'ListItemText', 'ListSubheader', 'Menu', 'MenuItem', 'Pagination',
  'Paper', 'Radio', 'Rating', 'Skeleton', 'Slide', 'Stack', 'styles', 'Switch', 'Tab', 'Table', 'TableBody', 'TableCell',
  'TableContainer', 'TableHead', 'TableRow', 'Tabs', 'TextField', 'Toolbar', 'Tooltip', 'Typography', 'Unstable_Grid2',
];

const SHOP_DEPS = [
  ...MUI_COMPONENTS.map((name) => `@mui/material/${name}`),
  '@mui/lab/LoadingButton',
  '@dnd-kit/core',
  '@dnd-kit/sortable',
  '@dnd-kit/utilities',
  '@hookform/resolvers/zod',
  '@reduxjs/toolkit/query/react',
  'react-dropzone',
  'react-hook-form',
  'zod',
  'dayjs',
];

export default defineConfig({
  // base: env.VITE_BASE_PATH,
  plugins: [
    react(),
    checker({
      // Commented out the eslint config to disable it
      // eslint: {
      //   lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"',
      // },
      overlay: {
        position: 'tl',
        initialIsOpen: false,
      },
    }),
  ],
  resolve: {
    alias: [
      {
        find: /^~(.+)/,
        replacement: path.join(process.cwd(), 'node_modules/$1'),
      },
      {
        find: /^src(.+)/,
        replacement: path.join(process.cwd(), 'src/$1'),
      },
    ],
  },
  // Pre-bundle every date-picker entry point in one pass. Discovering them
  // lazily makes Vite re-optimize mid-session, which can leave a tab holding
  // the LocalizationProvider from an old chunk while pickers resolve to a new
  // one — the "Can not find the date and time pickers localization context" error.
  optimizeDeps: {
    include: [
      '@mui/x-date-pickers/AdapterDayjs',
      '@mui/x-date-pickers/DateCalendar',
      '@mui/x-date-pickers/DatePicker',
      '@mui/x-date-pickers/DateTimePicker',
      '@mui/x-date-pickers/DesktopDatePicker',
      '@mui/x-date-pickers/DesktopDateTimePicker',
      '@mui/x-date-pickers/DesktopTimePicker',
      '@mui/x-date-pickers/LocalizationProvider',
      '@mui/x-date-pickers/MobileDatePicker',
      '@mui/x-date-pickers/MobileDateTimePicker',
      '@mui/x-date-pickers/MobileTimePicker',
      '@mui/x-date-pickers/StaticDatePicker',
      '@mui/x-date-pickers/StaticTimePicker',
      '@mui/x-date-pickers/TimePicker',
      '@mui/x-date-pickers/locales',
      ...SHOP_DEPS,
    ],
  },
  server: { port: PORT, host: true },
  preview: { port: PORT, host: true },
});
