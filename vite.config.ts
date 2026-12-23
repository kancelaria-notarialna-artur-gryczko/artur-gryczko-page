import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { staticPages } from './staticPages.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticPages()],
})
