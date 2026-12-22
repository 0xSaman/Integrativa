import Link from 'next/link'
import { LogOut } from 'lucide-react'
import { site } from '@/lib/site'
import { LogoMark } from './Icons'

export function AppShell({
  name,
  links,
  badge,
  children,
}: {
  name: string
  links: { href: string; label: string }[]
  badge?: string
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-creme">
      <header className="border-b border-areia bg-white/70 backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 font-serif text-lg text-salvia-900"><LogoMark className="h-9 w-9 bg-white" /> {site.name}</Link>
            {badge && <span className="chip hidden bg-salvia-100 text-salvia-700 sm:inline-flex">{badge}</span>}
            <nav className="hidden gap-5 text-sm text-salvia-900 md:flex">
              {links.map((l) => <Link key={l.href} href={l.href} className="hover:text-terra-700">{l.label}</Link>)}
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-salvia-700 sm:inline">{name}</span>
            <form action="/sair" method="post">
              <button className="btn-ghost px-3 py-1.5" aria-label="Sair"><LogOut className="h-4 w-4" /> Sair</button>
            </form>
          </div>
        </div>
        <nav className="container-x flex gap-4 overflow-x-auto pb-2 text-sm text-salvia-900 md:hidden">
          {links.map((l) => <Link key={l.href} href={l.href} className="whitespace-nowrap">{l.label}</Link>)}
        </nav>
      </header>
      <main className="container-x py-8">{children}</main>
    </div>
  )
}
