import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import { parseEnv } from './src/lib/parse-env.ts'

export default defineConfig(({ command, mode }) => {
  if (command === 'build') {
    parseEnv(loadEnv(mode, process.cwd(), 'VITE_'))
  }
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': resolve(import.meta.dirname, 'src') },
    },
  }
})
