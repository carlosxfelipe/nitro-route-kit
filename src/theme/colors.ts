import type { ColorValue } from "nitro-ui-renderer";

export interface NitroColorScheme {
  surface: number;
  surfaceContainerLowest: number;
  surfaceContainerLow: number;
  surfaceContainer: number;
  surfaceContainerHigh: number;
  surfaceContainerHighest: number;
  onSurface: number;
  onSurfaceVariant: number;
  outline: number;
  outlineVariant: number;
  primary: number;
  onPrimary: number;
  primaryContainer: number;
  onPrimaryContainer: number;
  secondary: number;
  onSecondary: number;
  secondaryContainer: number;
  onSecondaryContainer: number;
  error: number;
  onError: number;
  errorContainer: number;
  onErrorContainer: number;
  inverseSurface: number;
  onInverseSurface: number;
  scrim: number;
  shadow: number;
  online: number;
  buttonFallback: ColorValue;
}

/**
 * Light palette anchored on NitroUI's starter grays (white, 0xf2f2f7ff,
 * 0xe5e5eaff, 0x666666ff, black) with system-blue accents for interactive tokens.
 */
export const nitroLightColors: NitroColorScheme = {
  surface: 0xffffffff,
  surfaceContainerLowest: 0xffffffff,
  surfaceContainerLow: 0xf2f2f7ff,
  surfaceContainer: 0xebebf0ff,
  surfaceContainerHigh: 0xe5e5eaff,
  surfaceContainerHighest: 0xd1d1d6ff,
  onSurface: 0x000000ff,
  onSurfaceVariant: 0x666666ff,
  outline: 0xc7c7ccff,
  outlineVariant: 0xe5e5eaff,
  primary: 0x007affff,
  onPrimary: 0xffffffff,
  primaryContainer: 0xe5f1ffff,
  onPrimaryContainer: 0x004999ff,
  secondary: 0x5856d6ff,
  onSecondary: 0xffffffff,
  secondaryContainer: 0xe5f1ffff,
  onSecondaryContainer: 0x004999ff,
  error: 0xff3b30ff,
  onError: 0xffffffff,
  errorContainer: 0xffdad6ff,
  onErrorContainer: 0x410002ff,
  inverseSurface: 0x1c1c1eff,
  onInverseSurface: 0xffffffff,
  scrim: 0x00000073,
  shadow: 0x000000ff,
  online: 0x34c759ff,
  buttonFallback: "rgba(120, 120, 128, 0.16)",
};

/**
 * Dark palette anchored on NitroUI's starter grays (0x000000ff, 0x1c1c1eff,
 * 0x2c2c2eff, 0x9e9ea7ff, white) with dark-mode system-blue accents.
 */
export const nitroDarkColors: NitroColorScheme = {
  surface: 0x000000ff,
  surfaceContainerLowest: 0x000000ff,
  surfaceContainerLow: 0x1c1c1eff,
  surfaceContainer: 0x242426ff,
  surfaceContainerHigh: 0x2c2c2eff,
  surfaceContainerHighest: 0x3a3a3cff,
  onSurface: 0xffffffff,
  onSurfaceVariant: 0x9e9ea7ff,
  outline: 0x48484aff,
  outlineVariant: 0x2c2c2eff,
  primary: 0x0a84ffff,
  onPrimary: 0xffffffff,
  primaryContainer: 0x162d47ff,
  onPrimaryContainer: 0x8ec5ffff,
  secondary: 0x5e5ce6ff,
  onSecondary: 0xffffffff,
  secondaryContainer: 0x1c2b3aff,
  onSecondaryContainer: 0x8ec5ffff,
  error: 0xff453aff,
  onError: 0xffffffff,
  errorContainer: 0x4d1514ff,
  onErrorContainer: 0xffb4abff,
  inverseSurface: 0xf2f2f7ff,
  onInverseSurface: 0x000000ff,
  scrim: 0x0000008c,
  shadow: 0x000000ff,
  online: 0x30d158ff,
  buttonFallback: "rgba(120, 120, 128, 0.16)",
};
