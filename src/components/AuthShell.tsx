import Link from 'next/link'
import { BotanicalArt } from './Icons'
import { quotes, site } from '@/lib/site'

export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-between bg-salvia-900 p-12 text-creme lg:flex">
        <Link href="/" className="font-serif text-xl">{site.name}</Link>
        <BotanicalArt className="mx-auto w-64 opacity-90" />
        <figure>
          <blockquote className="font-serif text-2xl leading-snug">“{quotes[2].text}”</blockquote>
          <figcaption className="mt-3 text-sm text-salvia-300">— {quotes[2].author}</figcaption>
        </figure>
      </aside>
      <main className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-lg">
          <Link href="/" className="mb-8 block font-serif text-lg text-salvia-900 lg:hidden">{site.name}</Link>
          <h1 className="text-3xl text-salvia-900">{title}</h1>
          {subtitle && <p className="mt-2 text-salvia-900/70">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  )
}
