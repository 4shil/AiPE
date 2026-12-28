# AiPE

**Artificial Intelligence for Power Electronics**  
*Intelligent electronics engineering.*

AiPE is a local desktop studio for power electronics design, simulation, and AI-assisted engineering built on Electron, Next.js, TypeScript, and Rust/WebAssembly.

## Features

- AI agent integrations
- Schematic editor & PCB layout editor
- 3D assembly workspace
- Component & footprint editors
- KiCad compatibility
- SPICE (`ngspice`) & Pulsim simulation
- Thermal analysis (`Gmsh` + `Elmer`)
- Parasitic, EMC, and power integrity analysis

## Development

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for full setup and platform requirements (Node.js `24.24.0`, Rust `1.92.0` with `wasm32-unknown-unknown`, and Pulsim C++23 build tools).

```sh
npm ci
npm run libraries:download
npm run simulation:prepare
npm run thermal:prepare
npm run pulsim:prepare
npm run build
npm start
```

For development with hot reload, run `npm run dev`.

## Attribution & License

AiPE is derived from [OpenPE](https://github.com/Open-Power-Electronics/OpenPE) (source revision recorded in [UPSTREAM_SOURCE.md](UPSTREAM_SOURCE.md)). Upstream automatic application updates are disabled.

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for full license terms and third-party copyright notices.
