'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { pillars, site } from '@/lib/site'
import { LogoMark, PillarIcon } from './Icons'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="relative mx-auto max-w-5xl">
      <div
        className={`flex items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-500 sm:px-4 ${
          scrolled ? 'border-areia bg-white/85 shadow-[0_12px_40px_-20px_rgba(28,54,64,.35)]' : 'border-white/60 bg-white/50'
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 rounded-full pr-2">
          <LogoMark className="h-11 w-11 shrink-0 bg-white" />
          <span className="leading-tight">
            <span className="block font-serif text-[17px] text-salvia-900">{site.name}</span>
            <span className="hidden text-[11px] text-tinta/60 sm:block lg:hidden 2xl:block">{site.tagline}</span>
          </span>
        </Link>

        <nav aria-label="Temas" className="hidden items-center gap-1 lg:flex">
          {pillars.map((p) => {
            const active = pathname === `/${p.slug}`
            return (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className={`group flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition ${
                  active ? 'bg-ceu-100 text-salvia-900' : 'text-tinta/75 hover:bg-white hover:text-salvia-900'
                }`}
              >
                <PillarIcon name={p.icon} className="h-[18px] w-[18px] text-terra-500" />
                {p.title}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/cadastro" className="btn-terra px-4 py-2 sm:px-5">Agendar</Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full text-salvia-900 transition hover:bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="menu-temas"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* menu móvel */}
      <div
        id="menu-temas"
        className={`absolute inset-x-0 top-full mt-2 origin-top overflow-hidden rounded-3xl shadow-[0_20px_50px_-25px_rgba(28,54,64,.45)] border border-areia bg-white/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
        }`}
      >
        <nav aria-label="Temas" className="grid gap-1 p-2 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Link
              key={p.slug}
              href={`/${p.slug}`}
              className="group flex items-center gap-3 rounded-2xl p-3 transition hover:bg-ceu-50"
              style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ceu-100 text-terra-500">
                <PillarIcon name={p.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-serif text-salvia-900">{p.title}</span>
                <span className="block text-xs text-tinta/60">{p.kicker}</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
      </div>
    </header>
  )
}
