import type { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { siteUrl } from './metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/projects', '/research', '/experience', '/about', '/contact']
  const routes = [...pages, ...projects.map(({ slug }) => `/projects/${slug}`)]
  return routes.map(path => ({ url: siteUrl + path }))
}
