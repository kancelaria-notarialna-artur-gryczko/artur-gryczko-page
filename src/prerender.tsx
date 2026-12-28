import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { nextNewsDay } from './content/announcements.ts'
import { site } from './content/site.ts'
import { routes } from './routes.tsx'

// Runs only during the build, for staticPages.ts.

const { query, dataRoutes } = createStaticHandler(routes)

/** The page at the given path as HTML, the same as the browser makes at the first render. */
export async function render(path: string): Promise<string> {
  const context = await query(new Request(site.url + path))
  if (context instanceof Response) throw new Error(`${path} is a redirect`)

  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouterProvider router={createStaticRouter(dataRoutes, context)} context={context} hydrate={false} />
    </StrictMode>,
    // Keeps the map in its place. React would otherwise move a part this large to the end and need a script for it.
    { progressiveChunkSize: Infinity },
  )
  return new Response(prelude).text()
}

/** The day from which the announcements in the HTML files are out of date. */
export const newsUntil = nextNewsDay(__BUILD_DAY__)
