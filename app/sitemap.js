import { SITE } from '../lib/data'
import { allProjects } from '../lib/projects'

export default function sitemap() {
  return [
    { url: SITE, changeFrequency: 'weekly', priority: 1 },
    ...allProjects.map((p) => ({ url: `${SITE}/project/${p.slug}`, changeFrequency: 'monthly', priority: 0.7 })),
  ]
}