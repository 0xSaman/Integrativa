import Link from 'next/link'
import { Aurora, LogoMark, PillarIcon } from './Icons'
import { pillars, quotes, site } from '@/lib/site'

export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-salvia-900 p-12 text-white lg:flex">
        <Aurora className="opacity-40" />
        <Link href="/" className="relative flex items-center gap-3 font-serif text-xl">
          <LogoMark className="h-10 w-10" /> {site.name}
        </Link>
        <LogoMark full className="relative mx-auto h-44 w-44 animate-pop" />
        <div className="relative flex justify-center gap-4">
          {pillars.map((p, i) => (
            <span key={p.slug} className="grid h-16 w-16 animate-pop place-items-center rounded-full bg-white/10 text-terra-300 ring-1 ring-white/20" style={{ animationDelay: `${0.2 + i * 0.12}s` }}>
              <PillarIcon name={p.icon} className="h-8 w-8" />
            </span>
          ))}
        </div>
        <figure className="relative">
          <blockquote className="font-serif text-3xl leading-snug">{quotes[2].text}</blockquote>
          <figcaption className="mt-3 text-sm text-terra-300">{quotes[2].author}</figcaption>
        </figure>
      </aside>
      <main className="relative flex items-center justify-center overflow-hidden px-5 py-12">
        <Aurora className="opacity-50 lg:hidden" />
        <div className="relative w-full max-w-lg">
          <Link href="/" className="mb-8 flex items-center gap-2 font-serif text-lg text-salvia-900 lg:hidden">
            <LogoMark className="h-8 w-8" /> {site.name}
          </Link>
          <h1 className="text-4xl text-salvia-900">{title}</h1>
          {subtitle && <p className="mt-3 text-tinta/70">{subtitle}</p>}
          <div className="mt-8 rounded-[2rem] border border-areia bg-white/85 p-6 shadow-[0_20px_50px_-30px_rgba(28,54,64,.4)] backdrop-blur sm:p-8">{children}</div>
        </div>
      </main>
    </div>
  )
}
