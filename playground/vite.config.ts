import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import Inspect from 'vite-plugin-inspect'

export default defineConfig(({ mode }) => ({
  plugins: [Inspect()],
  resolve: {
    alias: mode === 'built' ? undefined : { 'obnoxious-log': fileURLToPath(new URL('../src/index.ts', import.meta.url)) },
  },
}))
