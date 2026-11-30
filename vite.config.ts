import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  plugins: [react()],
  fmt: {
    semi: false,
    singleQuote: true,
    ignorePatterns: ['pnpm-lock.yaml'],
  },
})
