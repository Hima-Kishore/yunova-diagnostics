
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, isPreview }) => ({
  plugins: [
    react(),
    tailwindcss(),
  ],

  base:
    command === 'serve' && !isPreview
      ? '/'
      : '/yunova-diagnostics/',
}))
