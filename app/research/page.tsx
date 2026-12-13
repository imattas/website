import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { allResearch } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'

export const metadata = genPageMetadata({ title: 'Research', description: 'Research notes and security analysis by Ian Mattas.' })

export default function ResearchPage() {
  const entries = [...allResearch].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  return <section className="divide-y divide-border"><header className="space-y-3 py-8"><p className="font-mono text-xs uppercase tracking-widest text-primary">Notes, analysis, and disclosures</p><h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Research</h1><p className="max-w-2xl text-lg leading-7 text-muted-foreground">Technical investigations into software behavior, vulnerability reports, and cryptographic claims. Each entry describes its scope and limitations.</p></header><ul className="divide-y divide-border">{entries.map((entry) => <li key={entry.path} className="py-6"><p className="text-xs text-muted-foreground">{entry.researchType ?? 'Research'} · {formatDate(entry.date, siteMetadata.locale)}</p><h2 className="mt-2 text-2xl font-semibold leading-8"><Link href={`/research/${entry.slug}`} className="hover:text-primary">{entry.title}</Link></h2>{entry.identifier && <p className="mt-1 text-sm text-muted-foreground">{entry.identifier}</p>}<p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{entry.summary}</p><div className="mt-3 flex flex-wrap">{entry.tags?.map((tag) => <Tag key={tag} text={tag} />)}</div></li>)}</ul></section>
}
