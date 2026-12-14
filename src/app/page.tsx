import Image from 'next/image'
import Link from 'next/link'
import retrato from '../../public/dra-bianca-bragaglia.jpg'
import { Activity, ArrowRight, CalendarHeart, MessageCircle, MessagesSquare, ShieldCheck, Sprout, Video } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { QuoteRotator } from '@/components/QuoteRotator'
import { InView } from '@/components/InView'
import { Aurora, HeroOrbit, LogoMark, PillarIcon } from '@/components/Icons'
import { faq, pillars, quotes, site, whatsappLink } from '@/lib/site'

const TILE = [
  'bg-ceu-100/70 hover:bg-ceu-100',
  'bg-salvia-100/70 hover:bg-salvia-100',
  'bg-terra-300/25 hover:bg-terra-300/35',
  'bg-ceu-50 hover:bg-white',
]
const ICON_BG = ['bg-white text-ceu-700', 'bg-white text-salvia-700', 'bg-white text-terra-700', 'bg-ceu-100 text-salvia-900']

const STEPS = [
  { icon: CalendarHeart, title: 'Agende', body: 'Crie seu cadastro e escolha consulta presencial ou online.' },
  { icon: MessagesSquare, title: 'Conte-me sobre você', body: 'Uma conversa guiada monta sua ficha de saúde antes da consulta.' },
  { icon: Sprout, title: 'Plano integrativo', body: 'Condutas personalizadas, unindo ciência, natureza e hábitos.' },
  { icon: Activity, title: 'Acompanhamento', body: 'Diário de bem-estar, retornos e ajustes no seu ritmo.' },
]

export default function Home() {
  return (
    <>
      <Header />
      <main className="-mt-[76px]">
        {/* TOPO */}
        <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
          <Aurora />
          <div className="container-x relative grid items-center gap-14 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="animate-rise text-sm font-medium text-terra-700">{site.tagline} · {site.crm}</p>
              <h1 className="mt-5 animate-rise text-[42px] leading-[1.05] text-salvia-900 [animation-delay:.1s] sm:text-6xl lg:text-[68px]">
                Cuidar da pessoa inteira, não apenas do sintoma.
              </h1>
              <p className="mt-6 max-w-lg animate-rise text-lg leading-relaxed text-tinta/75 [animation-delay:.2s]">{site.bioShort}</p>
              <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:.3s]">
                <Link href="/cadastro" className="btn-primary px-6 py-3.5 text-base">
                  Agendar consulta <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-ghost px-6 py-3.5 text-base">
                  <MessageCircle className="h-4 w-4 text-terra-500" /> Conversar no WhatsApp
                </a>
              </div>
              <ul className="mt-10 flex animate-rise flex-wrap gap-x-6 gap-y-2 text-sm text-tinta/65 [animation-delay:.4s]">
                <li className="flex items-center gap-2"><Video className="h-4 w-4 text-ceu-500" /> Presencial e online</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-salvia-500" /> Seus dados protegidos (LGPD)</li>
              </ul>
            </div>
            <HeroOrbit />
          </div>
        </section>

        {/* QUATRO CAMINHOS */}
        <section id="temas" className="container-x py-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl text-salvia-900 sm:text-5xl">Quatro caminhos de cuidado</h2>
            <p className="mt-4 text-lg text-tinta/70">Cada plano combina o que faz sentido para a sua história — sempre com avaliação médica.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className={`group relative flex flex-col overflow-hidden rounded-[2rem] p-7 transition duration-500 sm:p-9 ${TILE[i]}`}
              >
                <span className={`grid h-16 w-16 place-items-center rounded-2xl shadow-sm transition duration-500 group-hover:-rotate-6 ${ICON_BG[i]}`}>
                  <PillarIcon name={p.icon} className="h-9 w-9" />
                </span>
                <p className="mt-7 text-sm font-medium text-terra-700">{p.kicker}</p>
                <h3 className="mt-1 text-3xl text-salvia-900">{p.title}</h3>
                <p className="mt-3 max-w-md flex-1 leading-relaxed text-tinta/70">{p.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-salvia-900">
                  Conhecer
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white transition duration-500 group-hover:translate-x-1 group-hover:bg-terra-500 group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
                <PillarIcon name={p.icon} className="pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 text-white/60 transition duration-700 group-hover:scale-110" />
              </Link>
            ))}
          </div>
        </section>

        {/* FRASES */}
        <section className="container-x py-12">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ceu-100 via-creme to-salvia-100 px-6 py-16 sm:px-16 sm:py-20">
            <QuoteRotator quotes={[quotes[0], quotes[1], quotes[3], quotes[4], quotes[6], quotes[8]]} />
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="container-x grid items-center gap-12 py-20 md:grid-cols-[1fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 animate-morph bg-gradient-to-br from-ceu-200 via-salvia-100 to-terra-300/70 [animation-delay:-4s]" aria-hidden />
            <div className="relative aspect-[4/5] animate-morph overflow-hidden bg-ceu-100">
              <Image
                src={retrato}
                alt="Dra. Bianca Bragaglia, médica de Medicina Integrativa e Canabinoide, sorrindo, de jaleco branco"
                placeholder="blur"
                sizes="(min-width: 768px) 384px, 90vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figure className="relative mx-4 -mt-16 -rotate-1 rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-[0_24px_50px_-24px_rgba(28,54,64,.5)] backdrop-blur-md sm:absolute sm:-bottom-16 sm:-right-14 sm:mx-0 sm:mt-0 sm:w-[290px] lg:-right-24">
              <svg viewBox="0 0 48 36" className="h-5 w-7 text-terra-500" aria-hidden>
                <path fill="currentColor" d="M0 36V22C0 9.6 6.4 2.2 19 0l1.6 5C13.4 7 10.2 11.2 10 17h9v19H0Zm27 0V22C27 9.6 33.4 2.2 46 0l1.6 5c-7.2 2-10.4 6.2-10.6 12h9v19H27Z" />
              </svg>
              <blockquote className="mt-3 font-serif text-[17px] leading-snug text-salvia-900">{quotes[8].text}</blockquote>
              <figcaption className="mt-2 text-right font-script text-[34px] leading-none text-terra-700">Dra. Bianca Bragaglia</figcaption>
            </figure>
          </div>
          <div>
            <h2 className="text-4xl text-salvia-900 sm:text-5xl">{site.name}</h2>
            <p className="mt-2 text-sm font-medium text-terra-700">Médica · {site.crm}</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-tinta/75">
              <p>
                Atuação em Medicina Integrativa e Canabinoide, com foco em otimização da saúde, longevidade e qualidade de vida. O
                cuidado começa por uma escuta atenta da sua história.
              </p>
              <p>Alimentação, sono, movimento, emoções e contato com a natureza fazem parte do tratamento — junto com a medicina baseada em evidências.</p>
              {/* TODO: formação e pós-graduações concluídas (permitido pela Res. CFM 2.336/2023) */}
            </div>
          </div>
        </section>

        {/* JORNADA */}
        <section className="py-16">
          <div className="container-x">
            <h2 className="text-4xl text-salvia-900 sm:text-5xl">Como funciona</h2>
            <InView className="relative mt-14">
              <svg viewBox="0 0 1000 72" preserveAspectRatio="none" className="absolute left-0 top-0 hidden h-[72px] w-full md:block" aria-hidden>
                <path
                  className="journey-path"
                  d="M0 36 C 50 12, 90 12, 125 36 S 250 62, 375 36 S 500 10, 625 36 S 750 62, 875 36 S 960 18, 1000 30"
                  fill="none"
                  stroke="#B9774F"
                  strokeOpacity=".55"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                />
              </svg>
              <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="journey-node text-center" style={{ transitionDelay: `${0.4 + i * 0.35}s` }}>
                    <span className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-full bg-white text-salvia-700 shadow-[0_12px_30px_-14px_rgba(28,54,64,.4)] ring-8 ring-creme">
                      <s.icon className="h-7 w-7" strokeWidth={1.6} />
                      <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-terra-500 text-xs font-semibold text-white">{i + 1}</span>
                    </span>
                    <h3 className="mt-5 text-2xl text-salvia-900">{s.title}</h3>
                    <p className="mx-auto mt-2 max-w-[240px] text-tinta/70">{s.body}</p>
                  </li>
                ))}
              </ol>
            </InView>
            <div className="mt-14 text-center">
              <Link href="/cadastro" className="btn-terra px-7 py-3.5 text-base">Começar agora</Link>
            </div>
          </div>
        </section>

        {/* DÚVIDAS */}
        <section className="container-x grid gap-10 py-16 md:grid-cols-[1fr_1.4fr]">
          <h2 className="text-4xl text-salvia-900 sm:text-5xl">Dúvidas frequentes</h2>
          <div className="space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-3xl border border-areia bg-white/70 px-6 py-5 transition open:bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-salvia-900">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ceu-100 text-salvia-900 transition duration-300 group-open:rotate-45 group-open:bg-terra-500 group-open:text-white">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-tinta/70">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CHAMADA FINAL */}
        <section className="container-x pt-10">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-salvia-900 px-8 py-14 text-center sm:px-16">
            <Aurora className="opacity-40" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-4xl text-white sm:text-5xl">O primeiro passo é uma boa conversa.</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-ceu-100/85">Faça seu cadastro e escolha o melhor período. A equipe confirma o horário pelo WhatsApp.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/cadastro" className="btn-terra px-7 py-3.5 text-base">Agendar consulta</Link>
                <a href={whatsappLink()} target="_blank" rel="noopener" className="btn border border-white/30 px-7 py-3.5 text-base text-white hover:bg-white/10">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="Conversar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-salvia-500 text-white shadow-[0_14px_30px_-10px_rgba(63,111,94,.8)] transition hover:scale-105 hover:bg-salvia-700"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  )
}
