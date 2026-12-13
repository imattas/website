import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { formatDate } from 'pliny/utils/formatDate'
import type { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Research } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { projects } from '@/data/projects'

export default function Home({ posts, research }: { posts: CoreContent<Blog>[]; research: CoreContent<Research>[] }) {
  return (
    <div className="divide-y divide-border">
      <section className="grid gap-8 py-12 md:grid-cols-[1.5fr_0.8fr] md:items-center md:py-20">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-primary">Independent security research</p>
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl">Ian Mattas<span className="text-primary">.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">I investigate how software breaks, document what I learn, and build tools for the next investigation. My work centers on reverse engineering, vulnerability research, and systems development.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/research" className="rounded-lg bg-primary px-4 py-2.5 font-medium text-primary-foreground">Explore research ↗</Link><Link href="/about" className="rounded-lg border border-border px-4 py-2.5 font-medium">About me →</Link></div>
          <p className="mt-6 text-sm text-muted-foreground">Captain of <Link className="text-primary hover:underline" href="https://idktheflag.sh">idktheflag</Link> · <Link className="text-primary hover:underline" href="https://github.com/imattas">GitHub</Link></p>
        </div>
        <div className="rounded-xl border border-border bg-muted/50 p-6">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Areas of focus</p>
          <ul className="space-y-4 text-sm"><li><span className="mr-3 font-mono text-primary">01</span>Reverse engineering</li><li><span className="mr-3 font-mono text-primary">02</span>Vulnerability research</li><li><span className="mr-3 font-mono text-primary">03</span>Systems and developer tools</li><li><span className="mr-3 font-mono text-primary">04</span>Capture the flag</li></ul>
        </div>
      </section>

      <section className="py-10">
        <div className="mb-6 flex items-end justify-between"><div><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Technical writing</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Research</h2></div><Link href="/research" className="text-sm font-medium text-primary hover:underline">All research →</Link></div>
        <div className="grid gap-4 md:grid-cols-3">{research.slice(0, 3).map((item) => <article key={item.path} className="rounded-xl border border-border bg-muted/40 p-5 transition hover:border-primary/50"><p className="text-xs text-muted-foreground">{item.researchType ?? 'Research'} · {formatDate(item.date, siteMetadata.locale)}</p><h3 className="mt-4 text-lg font-semibold leading-7"><Link href={`/research/${item.slug}`} className="hover:text-primary">{item.title}</Link></h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.summary}</p><div className="mt-3 flex flex-wrap">{item.tags?.slice(0, 3).map((tag) => <Tag key={tag} text={tag} />)}</div></article>)}</div>
      </section>

      <section className="py-10">
        <div className="mb-5 flex items-end justify-between"><div><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Notes and essays</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Writing</h2></div><Link href="/blog" className="text-sm font-medium text-primary hover:underline">All posts →</Link></div>
        <ul className="divide-y divide-border border-y border-border">{posts.slice(0, 3).map((post) => <li key={post.path} className="grid gap-2 py-5 sm:grid-cols-[140px_1fr]"><time className="text-sm text-muted-foreground" dateTime={post.date}>{formatDate(post.date, siteMetadata.locale)}</time><div><h3 className="text-lg font-semibold"><Link href={`/${post.path}`} className="hover:text-primary">{post.title}</Link></h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{post.summary}</p></div></li>)}</ul>
      </section>

      <section className="py-10">
        <div className="mb-5 flex items-end justify-between"><div><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Things I build</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Selected projects</h2></div><Link href="/projects" className="text-sm font-medium text-primary hover:underline">All projects →</Link></div>
        <div className="grid gap-4 sm:grid-cols-2">{projects.slice(0, 4).map((project, i) => <article key={project.title} className="rounded-xl border border-border bg-muted/40 p-5"><p className="font-mono text-xs text-muted-foreground">0{i + 1}</p><h3 className="mt-3 text-lg font-semibold"><Link href={project.link} className="hover:text-primary">{project.title} ↗</Link></h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{project.description}</p></article>)}</div>
      </section>

      <section className="py-10 text-center"><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Have something interesting?</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Let’s compare notes.</h2><p className="mt-3 text-muted-foreground">Thoughtful conversations about security, systems, and research are welcome.</p><a href={`mailto:${siteMetadata.email}`} className="mt-5 inline-block rounded-lg border border-primary/50 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10">Get in touch ↗</a></section>
    </div>
  )
}
