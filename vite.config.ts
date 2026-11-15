import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A relative base keeps the build working from a domain root,
// a GitHub Pages project path, or any static host subfolder.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
