// Build-time entry: renders a route to HTML for scripts/prerender.js.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { projects } from './data/projects.js'

export { headFor, SITE_URL } from './seo.js'

export const routes = ['/', ...projects.map((p) => `/work/${p.slug}`)]

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
