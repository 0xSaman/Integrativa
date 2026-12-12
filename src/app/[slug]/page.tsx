import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { AlertTriangle, ArrowRight, Check, MessageCircle } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { QuoteBand } from '@/components/QuoteBand'
import { PillarIcon } from '@/components/Icons'
import { pillars, whatsappLink } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return pillars.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = pillars.find((x) => x.slug === slug)
  return p ? { title: `${p.title} — ${p.kicker}`, description: p.summary } : {}
}

export default async function PillarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = pillars.find((x) => x.slug === slug)
  if (!p) notFound()
  const others = pillars.filter((x) => x.slug !== p.slug)

  return (
    <>
      <Header />
      <main>
        <section className="container-x py-14 md:py-20">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-salvia-100 text-salvia-700">
              <PillarIcon name={p.icon} className="h-6 w-6" />
            </span>
            <p className="eyebrow">{p.kicker}</p>
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl text-salvia-900 sm:text-5xl">{p.title}</h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-salvia-900/80">
            {p.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
        </section>

        <section className="container-x grid gap-5 sm:grid-cols-2">
          {p.sections.map((s) => (
            <div key={s.title} className="card">
              <h2 className="text-xl text-salvia-900">{s.title}</h2>
              <p className="mt-2 text-salvia-900/75">{s.body}</p>
            </div>
          ))}
        </section>

        <section className="container-x py-14">
          <QuoteBand quote={p.quote} />
        </section>

        <section className="container-x grid gap-8 md:grid-cols-2">
          <div className="card bg-salvia-50">
            <h2 className="text-2xl text-salvia-900">Para quem pode ser indicado</h2>
            <ul className="mt-4 space-y-2">
              {p.forWhom.map((f) => (
                <li key={f} className="flex gap-2 text-salvia-900/85"><Check className="mt-0.5 h-5 w-5 shrink-0 text-salvia-500" />{f}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-salvia-700">A indicação é sempre individual e definida em consulta.</p>
          </div>
          <div className="card border-terra-300/60 bg-terra-300/10">
            <h2 className="text-2xl text-salvia-900">Cuidados importantes</h2>
            <ul className="mt-4 space-y-2">
              {p.care.map((c) => (
                <li key={c} className="flex gap-2 text-salvia-900/85"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-terra-500" />{c}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container-x grid gap-10 py-14 md:grid-cols-[1fr_1.4fr]">
          <h2 className="text-3xl text-salvia-900">Perguntas sobre {p.title.toLowerCase()}</h2>
          <div className="divide-y divide-areia">
            {p.faq.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-medium text-salvia-900">{f.q}</summary>
                <p className="mt-2 text-salvia-900/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-salvia-700 px-8 py-10 text-creme sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl">Quer saber se é indicado para você?</h2>
              <p className="mt-2 text-salvia-100">Agende uma avaliação individual.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/cadastro" className="btn bg-creme text-salvia-900 hover:bg-white">Agendar consulta</Link>
              <a href={whatsappLink(`Olá, Dra. Bianca! Tenho interesse em ${p.title}.`)} target="_blank" rel="noopener" className="btn border border-creme/50 hover:bg-white/10">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="container-x pt-14">
          <p className="eyebrow">Conheça também</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/${o.slug}`} className="card flex items-center justify-between hover:bg-white">
                <span className="font-serif text-lg text-salvia-900">{o.title}</span>
                <ArrowRight className="h-4 w-4 text-terra-700" />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
