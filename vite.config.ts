import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages: served from https://<user>.github.io/skillnest/
export default defineConfig({
  base: '/skillnest/',
  plugins: [react()],
})
