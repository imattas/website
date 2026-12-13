import Link from '@/components/Link'
import { projects } from '@/data/projects'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Projects', description: 'Software and research tools built by Ian Mattas.' })
export default function ProjectsPage() {
  return <section><header className="space-y-3 py-8"><p className="font-mono text-xs uppercase tracking-widest text-primary">Software and tools</p><h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1><p className="max-w-2xl text-lg leading-7 text-muted-foreground">Selected work in reverse engineering, systems, security, and applied math.</p></header><div className="grid gap-4 sm:grid-cols-2">{projects.map((project, index) => <article key={project.title} className="rounded-xl border border-border bg-muted/40 p-5"><p className="font-mono text-xs text-muted-foreground">0{index + 1}</p><h2 className="mt-3 text-xl font-semibold"><Link href={project.link} className="hover:text-primary">{project.title} ↗</Link></h2><p className="mt-2 leading-7 text-muted-foreground">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{tag}</span>)}</div></article>)}</div></section>
}
