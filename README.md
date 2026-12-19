# JustMake

The core of JustMake.

## Development

Install Node.js from `.node-version`, pnpm from the `packageManager` field in
`package.json`, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

| Command          | Purpose                                           |
| ---------------- | ------------------------------------------------- |
| `pnpm dev:web`   | Run the UI at http://127.0.0.1:1420 without Tauri |
| `pnpm check`     | Check types, formatting and lint rules            |
| `pnpm format`    | Apply Biome fixes and format Rust                 |
| `pnpm test`      | Run Vitest and Cargo tests                        |
| `pnpm build:web` | Build the frontend                                |
| `pnpm build`     | Package the desktop app for the current platform  |
| `pnpm clean`     | Remove frontend and Rust build artifacts          |

## License

[Elastic License 2.0](./LICENSE)
