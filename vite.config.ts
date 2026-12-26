import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
export default defineConfig({
  base: repo && !repo.endsWith('.github.io') ? '/' + repo + '/' : './',
  plugins: [react(), tailwind()],
  resolve: {
    alias: existsSync('node_modules/react-router-dom')
      ? {}
      : { 'react-router-dom': resolve('src/offlineRouter.tsx') },
  },
  test: { include: ['tests/*.test.*'], environment: 'jsdom' },
})
