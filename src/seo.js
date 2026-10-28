// Per-page <head> values. Used at build time to prerender each route's HTML,
// and in the browser to keep document.title in sync on client-side navigation.
import { getProject } from './data/projects.js'
import { profile } from './data/site.js'

export const SITE_URL = 'https://obaloluwa-automates.vercel.app'

const home = {
  title: `${profile.name} | ${profile.role}`,
  description:
    'I build Make, n8n and AI workflows that take repetitive work off your team, with the validation, error handling and monitoring that keep them running.',
  socialDescription:
    "Automations that don't fail silently. I build Make, n8n, Zapier and AI workflows that cut repetitive work, with validation and error handling built in.",
}

export function headFor(pathname) {
  if (pathname === '/') return { ...home, canonical: `${SITE_URL}/` }

  const match = pathname.match(/^\/work\/([^/]+)\/?$/)
  const project = match && getProject(match[1])
  if (project) {
    const description = project.summary
    return {
      title: `${project.title}: ${project.kicker} | ${profile.name}`,
      description,
      socialDescription: description,
      canonical: `${SITE_URL}/work/${project.slug}`,
    }
  }

  return {
    title: `Page not found | ${profile.name}`,
    description: home.description,
    socialDescription: home.socialDescription,
    canonical: null,
    noindex: true,
  }
}
