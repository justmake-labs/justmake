import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import tailwindcss from '@tailwindcss/postcss'

export default defineConfig({
  plugins: [pluginReact()],
  html: { title: 'JustMake', lang: 'en' },
  server: { host: '127.0.0.1', port: 1420, strictPort: true },
  tools: { postcss: { postcssOptions: { plugins: [tailwindcss()] } } },
})
