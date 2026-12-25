<p align="center">
  <img src="src/assets/logo.svg" alt="NitroUI" width="160" />
</p>

# Nitro Route Kit

Mobile starter kit built with [NitroUI](https://nitro-ui.com) (native iOS and Android with React, TypeScript, and Nitro).

## Preview

### Light Mode

![Nitro Route Kit — Light Mode (Home, Explore, Profile)](preview/screens-light.png)

### Dark Mode

![Nitro Route Kit — Dark Mode (Home, Explore, Profile)](preview/screens-dark.png)

## Clone

```sh
git clone https://github.com/carlosxfelipe/nitro-route-kit.git
cd nitro-route-kit
```

## Install `node_modules`

```sh
bun install
```

## Run (iOS & Android)

```sh
bun run start
```

- Press `i` (iOS) or `a` (Android) to **build and open** the native app — required on the first run or after adding new SVG assets, Material Symbols, or native dependencies so they are packaged into the native build.
- Press `shift+i` (iOS) or `shift+a` (Android) to open without rebuilding when only JS/TS code changed.

## Build Android APK

Using the `package.json` script (builds the release APK and copies it to `apk/nitroroutekit-v1.0.0.apk`):

```sh
bun run build:android
```

Or directly via NitroUI CLI:

```sh
bun run android -- --build-only --release
```

## Notes

- Unlike React Native / Expo, NitroUI does not include a built-in wrapper for the native iOS `UISwitch` component. `AppSwitch` is built using NitroUI `View` and native `view.animate` (the same cross-platform implementation on iOS and Android), unless you expose a custom local native Nitro module.
- **Android tab bar & stack header theming:**
  - `Tab.Navigator` in `src/App.tsx` sets Android-only `screenOptions` (`tabBarBackgroundColor`, `tabBarActiveTintColor`, `tabBarInactiveTintColor`, `tabBarActiveIndicatorColor`) to replace Material 3's default purple tones with the app's surface and blue accent colors (keeping iOS Liquid Glass untouched).
  - `ExploreStack` passes `headerTintColor` on Android (`colors.onSurface`) so stack titles stay legible in dark mode, and `android/app/src/main/res/values/styles.xml` + `values-night/styles.xml` set `android:colorBackground` (`#FFFFFF` / `#000000`) and `android:textColorPrimary` (`#000000` / `#FFFFFF`) so the native header matches the app background.
- **iOS stack header large titles (`nitro-ui-navigation`):** `ExploreStack` uses iOS's native `UINavigationController` bar (`headerTintColor: undefined`) with `ScrollView` `contentInsetAdjustmentBehavior="automatic"` so content scrolls behind the translucent/glass header, but `nitro-ui-navigation` (`0.7.0`) does not expose a `largeTitle` / `prefersLargeTitles` option in `StackNavigationOptions` yet, so collapsible large titles are not available without upstream support in `nitro-ui-navigation`.

## License

This project is licensed under the [MIT License](LICENSE).
