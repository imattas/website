import Link from '@/components/Link'
import { ctfResults } from '@/data/ctfResults'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'About', description: 'About Ian Mattas, security researcher and developer.' })
export default function AboutPage() {
  return <article className="prose max-w-none py-8 dark:prose-invert"><p className="font-mono text-xs uppercase tracking-widest text-primary">About</p><h1>Ian Mattas</h1><p>I’m a high school developer and security researcher from Ohio, and captain of <Link href="https://idktheflag.sh">idktheflag</Link>, a competitive CTF team.</p><p>My work focuses on reverse engineering, binary exploitation, vulnerability research, and systems development. I use disassemblers and debuggers to understand how software behaves, then build tools and writeups that make the work easier to reproduce.</p><h2>Programming languages</h2><p>Rust, C, C++, Assembly, Python, JavaScript, TypeScript, Java, and C#.</p><h2>Selected CTF results</h2><ul>{ctfResults.map((result) => <li key={result.competition}><strong>{result.placement}</strong> — {result.competition} ({result.date.slice(0, 4)})</li>)}</ul><h2>Elsewhere</h2><p>Find my projects on <Link href="https://github.com/imattas">GitHub</Link> or contact me at <a href="mailto:ian@mattas.net">ian@mattas.net</a>.</p></article>
}
