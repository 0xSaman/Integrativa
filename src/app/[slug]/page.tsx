import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { AlertTriangle, ArrowRight, Check, Globe, Handshake, MessageCircle } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { QuoteBand } from '@/components/QuoteBand'
import { Aurora, InstagramIcon, PillarIcon } from '@/components/Icons'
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
        <section className="relative -mt-[76px] overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
          <Aurora />
          <div className="container-x relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="animate-rise text-sm font-medium text-terra-700">{p.kicker}</p>
              <h1 className="mt-4 max-w-3xl animate-rise text-5xl leading-[1.05] text-salvia-900 [animation-delay:.1s] sm:text-6xl">{p.title}</h1>
              <div className="mt-6 max-w-2xl animate-rise space-y-4 text-lg leading-relaxed text-tinta/75 [animation-delay:.2s]">
                {p.intro.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
            <div className="relative mx-auto grid aspect-square w-full max-w-[300px] animate-pop place-items-center [animation-delay:.25s]">
              <div className="absolute inset-0 animate-morph bg-gradient-to-br from-ceu-200 via-salvia-100 to-terra-300/70" />
              <div className="absolute inset-6 animate-orbit rounded-full border border-dashed border-white/80" />
              <PillarIcon name={p.icon} className="relative h-32 w-32 animate-breathe text-salvia-900" />
            </div>
          </div>
        </section>

        <section className="container-x grid gap-5 sm:grid-cols-2">
          {p.sections.map((s) => (
            <div key={s.title} className="rounded-[2rem] border border-areia bg-white/80 p-7">
              <span className="mb-4 block h-1.5 w-10 rounded-full bg-gradient-to-r from-ceu-300 via-salvia-300 to-terra-300" />
              <h2 className="text-2xl text-salvia-900">{s.title}</h2>
              <p className="mt-2 text-salvia-900/75">{s.body}</p>
            </div>
          ))}
        </section>

        <section className="container-x py-14">
          <QuoteBand quote={p.quote} />
        </section>

        <section className="container-x grid gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] bg-salvia-100/70 p-8">
            <h2 className="text-2xl text-salvia-900">Para quem pode ser indicado</h2>
            <ul className="mt-4 space-y-2">
              {p.forWhom.map((f) => (
                <li key={f} className="flex gap-2 text-salvia-900/85"><Check className="mt-0.5 h-5 w-5 shrink-0 text-salvia-500" />{f}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-salvia-700">A indicação é sempre individual e definida em consulta.</p>
          </div>
          <div className="rounded-[2rem] bg-terra-300/20 p-8">
            <h2 className="text-2xl text-salvia-900">Cuidados importantes</h2>
            <ul className="mt-4 space-y-2">
              {p.care.map((c) => (
                <li key={c} className="flex gap-2 text-salvia-900/85"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-terra-500" />{c}</li>
              ))}
            </ul>
          </div>
        </section>

        {p.partner && (
          <section className="container-x pt-14">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-salvia-100 via-creme to-ceu-100 p-8 sm:p-12">
              <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
                <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white text-salvia-700 shadow-sm">
                  <Handshake className="h-10 w-10" strokeWidth={1.4} />
                </span>
                <div>
                  <p className="text-sm font-medium text-terra-700">{p.partner.kind}</p>
                  <h2 className="mt-1 text-3xl text-salvia-900 sm:text-4xl">{p.partner.name}</h2>
                  <div className="mt-4 max-w-2xl space-y-3 leading-relaxed text-tinta/75">
                    {p.partner.body.map((t) => <p key={t}>{t}</p>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={p.partner.instagram} target="_blank" rel="noopener" className="btn-ghost">
                      <InstagramIcon className="h-4 w-4 text-terra-500" /> {p.partner.instagramHandle}
                    </a>
                    <a href={p.partner.site} target="_blank" rel="noopener" className="btn-ghost">
                      <Globe className="h-4 w-4 text-terra-500" /> {p.partner.siteLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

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
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2.5rem] bg-salvia-900 px-8 py-10 text-white sm:flex-row sm:items-center sm:px-12">
            <div>
              <h2 className="text-2xl sm:text-3xl">Quer saber se é indicado para você?</h2>
              <p className="mt-2 text-ceu-100/85">Agende uma avaliação individual.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/cadastro" className="btn-terra">Agendar consulta</Link>
              <a href={whatsappLink(`Olá, Dra. Bianca! Tenho interesse em ${p.title}.`)} target="_blank" rel="noopener" className="btn border border-white/30 text-white hover:bg-white/10">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="container-x pt-16">
          <h2 className="text-3xl text-salvia-900">Conheça também</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/${o.slug}`} className="group flex items-center gap-4 rounded-[2rem] border border-areia bg-white/80 p-5 transition hover:bg-white">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ceu-100 text-terra-500"><PillarIcon name={o.icon} className="h-7 w-7" /></span>
                <span className="flex-1 font-serif text-lg text-salvia-900">{o.title}</span>
                <ArrowRight className="h-4 w-4 text-terra-700 transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
