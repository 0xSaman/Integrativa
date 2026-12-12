import Link from 'next/link'
import { pillars, site } from '@/lib/site'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-areia/70 bg-creme/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="leading-tight">
          <span className="block font-serif text-lg text-salvia-900">{site.name}</span>
          <span className="block text-[11px] uppercase tracking-[0.16em] text-salvia-700">{site.tagline}</span>
        </Link>
        <nav className="hidden items-center gap-5 whitespace-nowrap text-sm text-salvia-900 xl:flex">
          {pillars.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="hover:text-terra-700">
              {p.title}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="btn-ghost hidden whitespace-nowrap sm:inline-flex">Área do paciente</Link>
          <Link href="/cadastro" className="btn-primary">Agendar</Link>
        </div>
      </div>
      <nav className="container-x flex gap-4 overflow-x-auto pb-2 text-xs text-salvia-900 xl:hidden">
        {pillars.map((p) => (
          <Link key={p.slug} href={`/${p.slug}`} className="whitespace-nowrap">{p.title}</Link>
        ))}
        <Link href="/entrar" className="whitespace-nowrap font-medium sm:hidden">Área do paciente</Link>
      </nav>
    </header>
  )
}
