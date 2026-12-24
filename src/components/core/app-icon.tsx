import {
  type ColorValue,
  Image,
  type ImageProps,
  type ImageStyleProps,
} from "nitro-ui-renderer";

import githubIcon from "../../assets/icons/github.svg";

/**
 * Icon registry mapped to Material Symbols (plus bundled SVG overrides).
 * All Material Symbol entries are static object literals so the
 * `nitro-ui-material-symbols` bundler plugin replaces each one at build time.
 */
const ICON_SOURCES = {
  routes: { materialSymbol: "alt_route" },
  "bell-outline": { materialSymbol: "notifications" },
  "bell-ring-outline": { materialSymbol: "notifications_active" },
  home: { materialSymbol: "home", fill: true },
  "home-outline": { materialSymbol: "home" },
  compass: { materialSymbol: "explore", fill: true },
  "compass-outline": { materialSymbol: "explore" },
  account: { materialSymbol: "person", fill: true },
  "account-outline": { materialSymbol: "person" },
  "account-edit-outline": { materialSymbol: "edit" },
  "email-outline": { materialSymbol: "mail" },
  "lock-outline": { materialSymbol: "lock" },
  "arrow-right": { materialSymbol: "arrow_forward" },
  plus: { materialSymbol: "add" },
  "check-circle-outline": { materialSymbol: "check_circle" },
  "palette-outline": { materialSymbol: "palette" },
  close: { materialSymbol: "close" },
  magnify: { materialSymbol: "search" },
  "chevron-left": { materialSymbol: "chevron_left" },
  "chevron-right": { materialSymbol: "chevron_right" },
  "menu-up": { materialSymbol: "arrow_drop_up" },
  "menu-down": { materialSymbol: "arrow_drop_down" },
  "creation-outline": { materialSymbol: "wand_stars" },
  "inbox-outline": { materialSymbol: "inbox" },
  at: { materialSymbol: "alternate_email" },
  "eye-outline": { materialSymbol: "visibility" },
  "eye-off-outline": { materialSymbol: "visibility_off" },
  "calendar-month-outline": { materialSymbol: "calendar_month" },
  "calendar-today-outline": { materialSymbol: "today" },
  "view-week-outline": { materialSymbol: "view_week" },
  "view-list-outline": { materialSymbol: "view_list" },
  "view-grid-outline": { materialSymbol: "grid_view" },
  "tray-arrow-up": { materialSymbol: "upload" },
  "share-variant-outline": { materialSymbol: "share" },
  "bookmark-outline": { materialSymbol: "bookmark" },
  "shield-lock-outline": { materialSymbol: "shield_lock" },
  "cog-outline": { materialSymbol: "settings" },
  logout: { materialSymbol: "logout" },
  "white-balance-sunny": { materialSymbol: "light_mode" },
  "weather-night": { materialSymbol: "dark_mode" },
  "brightness-auto": { materialSymbol: "brightness_auto" },
  "water-outline": { materialSymbol: "water_drop" },
  progress: { materialSymbol: "progress_activity" },
  github: githubIcon,
} satisfies Record<string, NonNullable<ImageProps["image"]>>;

export type AppIconName = keyof typeof ICON_SOURCES;

export interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: ColorValue;
  layout?: ImageProps["layout"];
  style?: ImageStyleProps;
  testID?: string;
  accessibilityLabel?: string;
}

export function AppIcon({
  name,
  size = 24,
  color,
  layout,
  style,
}: AppIconProps) {
  return (
    <Image
      image={ICON_SOURCES[name]}
      resizeMode="contain"
      layout={{ width: size, height: size, ...layout }}
      style={{
        ...(color !== undefined ? { tintColor: color } : undefined),
        ...style,
      }}
    />
  );
}
