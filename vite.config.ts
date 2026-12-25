import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { announcementTexts } from './announcementTexts.ts'
import { photoFiles } from './photoFiles.ts'
import { staticPages } from './staticPages.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), announcementTexts(), photoFiles(), staticPages()],
})
