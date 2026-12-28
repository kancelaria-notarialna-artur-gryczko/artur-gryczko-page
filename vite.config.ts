import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { announcementTexts } from './announcementTexts.ts'
import { photoFiles } from './photoFiles.ts'
import { officeToday } from './src/lib/day.ts'
import { PRERENDER_FOLDER, staticPages } from './staticPages.ts'

// Vite reads this file once for each of the two builds below, and both need the same day.
process.env.BUILD_DAY ??= officeToday()

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), announcementTexts(), photoFiles(), staticPages()],
  define: { __BUILD_DAY__: JSON.stringify(process.env.BUILD_DAY) },
  environments: {
    ssr: {
      build: {
        outDir: PRERENDER_FOLDER,
        copyPublicDir: false,
        rolldownOptions: { input: 'src/prerender.tsx' },
      },
    },
  },
  builder: {
    // First the app that staticPages.ts uses to write the pages, then the website itself.
    async buildApp({ build, environments }) {
      await build(environments.ssr)
      await build(environments.client)
    },
  },
})
