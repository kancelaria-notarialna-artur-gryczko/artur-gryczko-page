import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import '@fontsource-variable/archivo/index.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import './styles/global.css'
import { startTheme } from './lib/theme.ts'
import { routes } from './routes.tsx'

startTheme()

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes)} />
  </StrictMode>
)

// The build saves the text of each page in its HTML file (see prerender.tsx). 404.html and the
// development server start empty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
