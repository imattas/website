import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'
export const metadata = genPageMetadata({ title: 'About', description: 'About Ian Mattas.' })
export default function Members() { return <section className="py-8"><p className="font-mono text-xs uppercase tracking-widest text-primary">Profile</p><h1 className="mt-2 text-4xl font-bold">Ian Mattas</h1><p className="mt-4 text-muted-foreground">Developer and security researcher focused on reverse engineering and vulnerability research.</p><Link className="mt-4 inline-block text-primary hover:underline" href="/about">Read the about page →</Link></section> }
