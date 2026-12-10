// Data-only design tokens. No React, no ThemeProvider, no useTheme.
// `text.secondary` stays #A7A2B3 exactly as in Mobile.
export {
  palette,
  semanticColors,
  typography,
  fontFamilies,
  spacing,
  MIN_TOUCH_TARGET,
  radius,
  shadows,
  glows,
  durations,
  easings,
  springs,
} from './tokens';
export type { Palette, SemanticColors } from './colors';
export type { Typography, TypographyVariant } from './typography';
export type { Spacing, SpacingToken } from './spacing';
export type { Radius } from './radius';
export type { Shadows, Glows } from './shadows';
export type { Durations, Easings, Springs } from './motion';
export { contrastRatio, hexToRgb, passesAA, relativeLuminance } from './contrast';
