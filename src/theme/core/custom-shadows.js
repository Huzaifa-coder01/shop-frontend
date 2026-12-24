import { varAlpha } from '../styles';
import { grey, info, error, common, primary, success, warning, secondary } from './palette';

export function createShadowColor(colorChannel) {
  return `0 8px 16px 0 ${varAlpha(colorChannel, 0.24)}`;
}

export function customShadows(colorScheme) {
  const colorChannel = colorScheme === 'light' ? grey['900Channel'] : common.blackChannel;

  return {
    z1: `0 1px 2px 0 ${varAlpha(colorChannel, 0.08)}`,
    z4: `0 2px 6px 0 ${varAlpha(colorChannel, 0.08)}`,
    z8: `0 4px 12px 0 ${varAlpha(colorChannel, 0.08)}`,
    z12: `0 8px 20px -4px ${varAlpha(colorChannel, 0.1)}`,
    z16: `0 12px 28px -6px ${varAlpha(colorChannel, 0.12)}`,
    z20: `0 16px 36px -8px ${varAlpha(colorChannel, 0.14)}`,
    z24: `0 20px 48px -8px ${varAlpha(colorChannel, 0.16)}`,
    dialog: `0 24px 64px -12px ${varAlpha(common.blackChannel, 0.28)}`,
    card: `0 0 0 1px ${varAlpha(colorChannel, 0.08)}, 0 1px 2px 0 ${varAlpha(colorChannel, 0.04)}`,
    dropdown: `0 0 0 1px ${varAlpha(colorChannel, 0.06)}, 0 12px 32px -8px ${varAlpha(colorChannel, 0.2)}`,
    primary: createShadowColor(primary.mainChannel),
    secondary: createShadowColor(secondary.mainChannel),
    info: createShadowColor(info.mainChannel),
    success: createShadowColor(success.mainChannel),
    warning: createShadowColor(warning.mainChannel),
    error: createShadowColor(error.mainChannel),
  };
}
