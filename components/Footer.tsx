import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialBar from '@/components/SocialBar'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="flex flex-col items-center py-8">
        <div className="mb-3 flex space-x-4">
          <SocialBar size={6} email={siteMetadata.email} github={siteMetadata.github} linkedin={siteMetadata.linkedin} twitter={siteMetadata.twitter} />
        </div>
        <div className="mb-2 flex space-x-2 text-sm text-muted-foreground">
          <Link href="/">{siteMetadata.title}</Link><span>·</span><span>© {new Date().getFullYear()}</span>
        </div>
        <p className="max-w-2xl text-center text-xs leading-5 text-muted-foreground/70">
          Site design based on <Link href="https://github.com/project-sekai-ctf/sekai.team">sekai.team</Link> and the Tailwind Next.js Starter Blog. Content and research by Ian Mattas.
        </p>
      </div>
    </footer>
  )
}
