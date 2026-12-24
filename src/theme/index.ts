import { useColorScheme } from "nitro-ui-renderer";

import {
  type NitroColorScheme,
  nitroDarkColors,
  nitroLightColors,
} from "./colors";

export {
  type NitroColorScheme,
  nitroDarkColors,
  nitroLightColors,
} from "./colors";

export type AppColorScheme = NitroColorScheme;

/**
 * Returns the active light/dark NitroUI color scheme derived from `useColorScheme()`.
 */
export function useAppTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return {
    colorScheme,
    isDark,
    colors: isDark ? nitroDarkColors : nitroLightColors,
  };
}
