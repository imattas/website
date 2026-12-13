'use client'

import headerNavLinks from '@/data/headerNavLinks'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import Link from '@/components/Link'
import { Button } from './ui/button'

const Header = () => (
  <header className="flex items-center justify-between border-b border-border py-6">
    <Link href="/" aria-label="Ian Mattas home" className="flex items-center gap-3 no-underline">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 font-mono text-sm font-bold text-primary">IM</span>
      <span className="text-lg font-semibold tracking-tight text-foreground">Ian Mattas</span>
    </Link>
    <div className="flex items-center text-base leading-5">
      <nav aria-label="Main navigation" className="mr-1 hidden sm:flex sm:gap-1">
        {headerNavLinks.map((link) => <Link key={link.title} href={link.href}><Button variant="ghost">{link.title}</Button></Link>)}
      </nav>
      <div className="flex gap-1"><ThemeSwitch /><SearchButton /><MobileNav /></div>
    </div>
  </header>
)

export default Header
