import { MetadataRoute } from 'next'
import { allBlogs, allResearch } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', 'about', 'blog', 'research', 'projects'].map((route) => ({ url: `${siteMetadata.siteUrl}/${route}`, lastModified: new Date() }))
  const posts = allBlogs.map((post) => ({ url: `${siteMetadata.siteUrl}/${post.path}`, lastModified: post.lastmod || post.date }))
  const research = allResearch.map((entry) => ({ url: `${siteMetadata.siteUrl}/${entry.path}`, lastModified: entry.lastmod || entry.date }))
  return [...routes, ...posts, ...research]
}
