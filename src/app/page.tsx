import Link from 'next/link'
import { ArrowRight, MessageCircle, ShieldCheck, Stethoscope, Video } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { QuoteBand } from '@/components/QuoteBand'
import { BotanicalArt, PillarIcon } from '@/components/Icons'
import { faq, journey, pillars, quotes, site, whatsappLink } from '@/lib/site'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="container-x grid items-center gap-10 py-14 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div>
            <p className="eyebrow">{site.tagline}</p>
            <h1 className="mt-4 text-4xl leading-[1.1] text-salvia-900 sm:text-5xl lg:text-6xl">
              Cuidar da pessoa inteira, <em className="text-terra-700">não apenas do sintoma.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-salvia-900/80">{site.bioShort}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cadastro" className="btn-primary px-6 py-3 text-base">
                Iniciar minha jornada <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-ghost px-6 py-3 text-base">
                <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-salvia-700">
              <span className="flex items-center gap-2"><Stethoscope className="h-4 w-4" /> {site.crm}</span>
              <span className="flex items-center gap-2"><Video className="h-4 w-4" /> Presencial e online</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Dados protegidos (LGPD)</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            {/* Substitua por /public/bianca.jpg quando houver foto autorizada */}
            <BotanicalArt className="w-full drop-shadow-sm" />
            <div className="absolute -bottom-4 -left-4 max-w-[230px] rounded-2xl bg-white p-4 text-sm shadow-lg">
              <p className="font-serif text-salvia-900">“{quotes[8].text}”</p>
              <p className="mt-1 text-xs text-salvia-700">— Dra. Bianca</p>
            </div>
          </div>
        </section>

        {/* PILARES */}
        <section id="pilares" className="container-x py-12">
          <div className="max-w-2xl">
            <p className="eyebrow">Áreas de cuidado</p>
            <h2 className="mt-3 text-3xl text-salvia-900 sm:text-4xl">Quatro caminhos, um mesmo propósito: sua saúde em equilíbrio.</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {pillars.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="card group flex flex-col transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-salvia-50 text-salvia-700">
                    <PillarIcon name={p.icon} className="h-5 w-5" />
                  </span>
                  <span className="eyebrow">{p.kicker}</span>
                </div>
                <h3 className="mt-4 text-2xl text-salvia-900">{p.title}</h3>
                <p className="mt-2 flex-1 text-salvia-900/75">{p.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-terra-700">
                  Saiba mais <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="container-x py-12">
          <QuoteBand quote={quotes[0]} dark />
        </section>

        {/* SOBRE */}
        <section id="sobre" className="container-x grid gap-10 py-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Sobre a médica</p>
            <h2 className="mt-3 text-3xl text-salvia-900 sm:text-4xl">{site.name}</h2>
            <p className="mt-2 text-sm text-salvia-700">Médica — {site.crm}</p>
          </div>
          <div className="space-y-4 text-salvia-900/80">
            <p>
              Médica com atuação em Medicina Integrativa e Canabinoide, dedicada à otimização da saúde, à longevidade e à
              qualidade de vida. Seu trabalho parte de uma escuta atenta da história de cada paciente para construir um plano
              que integra ciência, natureza e hábitos.
            </p>
            <p>
              Alimentação, sono, movimento, emoções e conexão com a natureza fazem parte do tratamento — junto com a
              medicina baseada em evidências.
            </p>
            {/* TODO: inserir formação, pós-graduações concluídas e instituições (permitido pela Res. CFM 2.336/2023) */}
          </div>
        </section>

        {/* JORNADA */}
        <section className="bg-salvia-50 py-16">
          <div className="container-x">
            <p className="eyebrow">Como funciona</p>
            <h2 className="mt-3 text-3xl text-salvia-900 sm:text-4xl">Sua jornada de cuidado</h2>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {journey.map((s, i) => (
                <li key={s.title} className="card bg-white">
                  <span className="font-serif text-4xl text-terra-500">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-xl text-salvia-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-salvia-900/75">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 text-center">
              <Link href="/cadastro" className="btn-terra px-6 py-3 text-base">Fazer meu cadastro <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        {/* FRASES */}
        <section className="container-x py-16">
          <p className="eyebrow">Inspirações</p>
          <h2 className="mt-3 text-3xl text-salvia-900 sm:text-4xl">Sabedoria que atravessa os séculos</h2>
          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {[quotes[2], quotes[5], quotes[4], quotes[7], quotes[6], quotes[1]].map((q) => (
              <figure key={q.text} className="card mb-5 break-inside-avoid bg-white">
                <blockquote className="font-serif text-xl leading-snug text-salvia-900">“{q.text}”</blockquote>
                <figcaption className="mt-3 text-xs text-salvia-700">— {q.author}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="container-x grid gap-10 py-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2 className="mt-3 text-3xl text-salvia-900 sm:text-4xl">Perguntas comuns</h2>
          </div>
          <div className="divide-y divide-areia">
            {faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-medium text-salvia-900">
                  <span className="mr-2 text-terra-500 group-open:hidden">+</span>
                  <span className="mr-2 hidden text-terra-500 group-open:inline">−</span>
                  {f.q}
                </summary>
                <p className="mt-2 pl-5 text-salvia-900/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container-x pt-8">
          <div className="rounded-3xl bg-terra-500 px-8 py-12 text-white sm:px-14">
            <h2 className="text-3xl sm:text-4xl">Pronta(o) para dar o primeiro passo?</h2>
            <p className="mt-3 max-w-xl text-white/85">Faça seu cadastro e solicite sua consulta. A equipe retorna para confirmar o melhor horário.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/cadastro" className="btn bg-white px-6 py-3 text-base text-terra-700 hover:bg-creme">Quero me cadastrar</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn border border-white/60 px-6 py-3 text-base hover:bg-white/10">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  )
}
