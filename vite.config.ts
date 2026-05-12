import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: {
    port: 4000,
    open: true
  },
  plugins: [tailwindcss()]
})