import { defineDocumentType, ComputedFields, makeSource } from 'contentlayer/source-files'
import { readdirSync, readFileSync, writeFileSync } from 'fs'
import readingTime from 'reading-time'
import GithubSlugger from 'github-slugger'
import path from 'path'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { remarkExtractFrontmatter, remarkCodeTitles, remarkImgToJsx, extractTocHeadings } from 'pliny/mdx-plugins/index.js'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeCitation from 'rehype-citation'
import rehypePrismPlus from 'rehype-prism-plus'
import rehypePresetMinify from 'rehype-preset-minify'
import siteMetadata from './data/siteMetadata'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer.js'

const root = process.cwd()
const isProduction = process.env.NODE_ENV === 'production'

function patchGeneratedJsonImports(directory = path.join(root, '.contentlayer', 'generated')) {
  if (!readdirSync(directory, { withFileTypes: true }).length) return
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) patchGeneratedJsonImports(file)
    else if (entry.isFile() && entry.name.endsWith('.mjs')) {
      const source = readFileSync(file, 'utf8')
      const compatible = source.replaceAll(" assert { type: 'json' }", '')
      if (source !== compatible) writeFileSync(file, compatible)
    }
  }
}
const computedFields: ComputedFields = {
  readingTime: { type: 'json', resolve: (doc) => readingTime(doc.body.raw) },
  slug: { type: 'string', resolve: (doc) => doc._raw.flattenedPath.replace(/^.+?(\/)/, '') },
  path: { type: 'string', resolve: (doc) => doc._raw.flattenedPath },
  filePath: { type: 'string', resolve: (doc) => doc._raw.sourceFilePath },
  toc: { type: 'string', resolve: (doc) => extractTocHeadings(doc.body.raw) },
}

function createTagCount(allBlogs) {
  const tagCount: Record<string, { slug: string; proper: string; count: number }> = {}
  allBlogs.forEach((file) => {
    if (file.tags && (!isProduction || file.draft !== true)) {
      file.tags.forEach((tag) => {
        const slug = GithubSlugger.slug(tag)
        if (!(slug in tagCount)) tagCount[slug] = { slug, proper: tag, count: 0 }
        tagCount[slug].count += 1
      })
    }
  })
  writeFileSync('./app/tag-data.json', JSON.stringify(tagCount))
}

function createSearchIndex(allBlogs) {
  if (siteMetadata?.search?.provider === 'kbar' && siteMetadata.search.kbarConfig.searchDocumentsPath) {
    writeFileSync(`public/${siteMetadata.search.kbarConfig.searchDocumentsPath}`, JSON.stringify(allCoreContent(sortPosts(allBlogs))))
  }
}

const sharedFields = {
  title: { type: 'string', required: true },
  date: { type: 'date', required: true },
  tags: { type: 'list', of: { type: 'string' }, default: [] },
  lastmod: { type: 'date' },
  summary: { type: 'string' },
  images: { type: 'list', of: { type: 'string' } },
  authors: { type: 'list', of: { type: 'string' } },
  layout: { type: 'string' },
  canonicalUrl: { type: 'string' },
} as const

export const Blog = defineDocumentType(() => ({
  name: 'Blog', filePathPattern: 'blog/**/*.mdx', contentType: 'mdx',
  fields: { ...sharedFields, draft: { type: 'boolean' }, bibliography: { type: 'string' } },
  computedFields: {
    ...computedFields,
    structuredData: { type: 'json', resolve: (doc) => ({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: doc.title, datePublished: doc.date, dateModified: doc.lastmod || doc.date, description: doc.summary, image: doc.images?.[0] || siteMetadata.socialBanner, url: `${siteMetadata.siteUrl}/${doc._raw.flattenedPath}`, author: doc.authors }) },
  },
}))

export const Research = defineDocumentType(() => ({
  name: 'Research', filePathPattern: 'research/**/*.mdx', contentType: 'mdx',
  fields: { ...sharedFields, researchType: { type: 'string' }, identifier: { type: 'string' } },
  computedFields,
}))

export const Authors = defineDocumentType(() => ({
  name: 'Authors', filePathPattern: 'authors/**/*.mdx', contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true }, avatar: { type: 'string', required: true }, description: { type: 'string', required: true },
    specialties: { type: 'list', of: { type: 'string' } }, occupation: { type: 'string' }, company: { type: 'string' },
    member: { type: 'boolean' }, isCaptain: { type: 'boolean' }, joinDate: { type: 'string' }, retired: { type: 'boolean' },
    email: { type: 'string' }, github: { type: 'string' }, facebook: { type: 'string' }, youtube: { type: 'string' },
    linkedin: { type: 'string' }, twitter: { type: 'string' }, ctftime: { type: 'string' }, discord: { type: 'string' },
    web: { type: 'string' }, hackerearth: { type: 'string' }, codeforces: { type: 'string' },
  },
  computedFields,
}))

export default makeSource({
  contentDirPath: 'data', documentTypes: [Blog, Research, Authors],
  mdx: {
    cwd: process.cwd(),
    remarkPlugins: [remarkExtractFrontmatter, remarkGfm, remarkCodeTitles, remarkMath, remarkImgToJsx],
    rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings, rehypeKatex, [rehypeCitation, { path: path.join(root, 'data') }], [rehypePrismPlus, { defaultLanguage: 'js', ignoreMissing: true }], rehypePresetMinify],
  },
  onSuccess: async () => {
    patchGeneratedJsonImports()
    const allBlogs = JSON.parse(readFileSync(path.join(root, '.contentlayer', 'generated', 'Blog', '_index.json'), 'utf8'))
    createTagCount(allBlogs)
    createSearchIndex(allBlogs)
  },
})
