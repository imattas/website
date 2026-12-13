import 'css/prism.css'
import 'katex/dist/katex.css'
import { allResearch, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { components } from '@/components/MDXComponents'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { notFound } from 'next/navigation'
import { genPageMetadata } from 'app/seo'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'

export const dynamicParams = false
export async function generateMetadata({ params }: { params: { slug: string[] } }) {
  const slug = decodeURI(params.slug.join('/'))
  const entry = allResearch.find((item) => item.slug === slug)
  if (!entry) return
  return genPageMetadata({ title: entry.title, description: entry.summary, alternates: { canonical: `./` } })
}
export const generateStaticParams = async () => allResearch.map((entry) => ({ slug: entry.slug.split('/') }))

export default function ResearchEntry({ params }: { params: { slug: string[] } }) {
  const slug = decodeURI(params.slug.join('/'))
  const entry = allResearch.find((item) => item.slug === slug)
  if (!entry) return notFound()
  const author = allAuthors.find((item) => item.slug === 'ian')
  return <article className="mx-auto max-w-4xl"><header className="border-b border-border py-8"><Link href="/research" className="text-sm text-primary hover:underline">← Research</Link><p className="mt-6 text-sm text-muted-foreground">{entry.researchType ?? 'Research'} · {formatDate(entry.date, siteMetadata.locale)}</p><h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{entry.title}</h1>{entry.identifier && <p className="mt-3 text-sm text-muted-foreground">{entry.identifier}</p>}<p className="mt-4 max-w-3xl text-lg leading-7 text-muted-foreground">{entry.summary}</p><div className="mt-3 flex flex-wrap">{entry.tags?.map((tag) => <Tag key={tag} text={tag} />)}</div><p className="mt-5 text-sm text-muted-foreground">By <Link href="/about" className="text-primary hover:underline">{author?.name ?? siteMetadata.author}</Link></p></header><div className="prose max-w-none py-8 dark:prose-invert"><MDXLayoutRenderer code={entry.body.code} components={components} toc={entry.toc} /></div></article>
}
