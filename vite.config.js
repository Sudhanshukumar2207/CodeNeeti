import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerenderHead from './scripts/prerender-head.js'

export default defineConfig({
  plugins: [react(), prerenderHead()],
  base: '/'
})