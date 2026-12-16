# Third-party notices

Pocket TV's own files are in `index.html`, `styles.css`, and `app.js`. It uses the following third-party software. No ROMs are included.

## RetroKit 0.5.8

- Files: `vendor/retrokit/retrokit.js`, `vendor/retrokit/LICENSE`
- Source: https://github.com/Jellyfin-PG/RetroKit
- Package: https://www.npmjs.com/package/@grimmdev/retrokit
- License: MIT (see `vendor/retrokit/LICENSE`)
- Role: loads the emulator core, draws video, plays audio, and sends remote input.
- Local change: `retrokit.js` adds `video_font_enable = "false"` and `config_save_on_exit = "false"` to the default RetroArch config, so RetroArch does not draw its own on-screen messages ("Paused", "Saved config") over the game and does not write its config on exit. Both copies of the default config in the bundle are changed.

## Gambatte libretro core (WebAssembly build)

- Files: `cores/gambatte_libretro.js`, `cores/gambatte_libretro.wasm`, `vendor/gambatte/COPYING`
- Upstream source: https://github.com/libretro/gambatte-libretro
- Build source: https://github.com/Jellyfin-PG/RetroKit/releases/tag/cores-latest
- Build workflow: https://github.com/Jellyfin-PG/RetroKit/blob/main/.github/workflows/build-libretro-cores.yml
- Release date: 2026-12-05
- License: GPL-2.0-only (see `vendor/gambatte/COPYING`)
- SHA-256:
  - `gambatte_libretro.js`: `72b8b246966eb6202420c7e4a9f1aa50b26c8c5e01cbff6793e41b7b06c688ba`
  - `gambatte_libretro.wasm`: `f346ca2270fae0583ed5a99c7d7df10dfcc28f0662eda5bfb8493be8be096ab8`
- Role: emulates Game Boy and Game Boy Color.
