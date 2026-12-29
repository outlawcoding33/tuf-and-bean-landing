import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves the site from /<repository-name>/
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/tuf-and-bean-landing/' : '/',
  plugins: [react(), tailwindcss()],
}))
