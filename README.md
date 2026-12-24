<p align="center">
  <img src="src/assets/logo.svg" alt="NitroUI" width="160" />
</p>

# Nitro Route Kit

Mobile starter kit built with [NitroUI](https://nitro-ui.com) (native iOS and Android with React, TypeScript, and Nitro).

Repository: [https://github.com/carlosxfelipe/nitro-route-kit](https://github.com/carlosxfelipe/nitro-route-kit)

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

## Notes

- Unlike React Native / Expo, NitroUI does not include a built-in wrapper for the native iOS `UISwitch` component. `AppSwitch` is built using NitroUI `View` and native `view.animate` (the same cross-platform implementation on iOS and Android), unless you expose a custom local native Nitro module.

## License

This project is licensed under the [MIT License](LICENSE).
