import celebrateDark from 'src/assets/icons/group-icons/celebrate-dark.png';
import celebrateLight from 'src/assets/icons/group-icons/celebrate-light.png';
import fashionDark from 'src/assets/icons/group-icons/fashion-dark.png';
import fashionLight from 'src/assets/icons/group-icons/fashion-light.png';
import houseDark from 'src/assets/icons/group-icons/house-dark.png';
import houseLight from 'src/assets/icons/group-icons/house-light.png';
import pizzaDark from 'src/assets/icons/group-icons/pizza-dark.png';
import pizzaLight from 'src/assets/icons/group-icons/pizza-light.png';
import starDark from 'src/assets/icons/group-icons/star-dark.png';
import starLight from 'src/assets/icons/group-icons/star-light.png';
import treeDark from 'src/assets/icons/group-icons/tree-dark.png';
import treeLight from 'src/assets/icons/group-icons/tree-light.png';

// ----------------------------------------------------------------------
// Group emoji/icon picker options. Each icon ships as a "dark" variant
// (for display on light/neutral backgrounds) and a "light" (white) variant
// (for display on top of the chosen accent color, e.g. selected state,
// table avatars).
// ----------------------------------------------------------------------
export const GROUP_ICON_OPTIONS = [
  { key: 'star', label: 'Star', dark: starDark, light: starLight },
  { key: 'house', label: 'House', dark: houseDark, light: houseLight },
  { key: 'celebrate', label: 'Celebrate', dark: celebrateDark, light: celebrateLight },
  { key: 'tree', label: 'Tree', dark: treeDark, light: treeLight },
  { key: 'pizza', label: 'Pizza', dark: pizzaDark, light: pizzaLight },
  { key: 'fashion', label: 'Fashion', dark: fashionDark, light: fashionLight },
];

export const GROUP_ICON_MAP = GROUP_ICON_OPTIONS.reduce((acc, option) => {
  acc[option.key] = option;
  return acc;
}, {});

export const GROUP_ACCENT_COLORS = ['#041A2F', '#C99300', '#A000D5', '#10B981', '#009FBC', '#8B5CF6', '#129A00', '#4ECDC4', '#965C00'];
