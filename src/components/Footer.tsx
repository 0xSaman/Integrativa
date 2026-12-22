import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { InstagramIcon, LogoMark, PillarIcon } from './Icons'
import { pillars, site, whatsappLink } from '@/lib/site'

export function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden bg-tinta text-ceu-100">
      <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terra-500/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-salvia-500/20 blur-3xl" />
      <div className="container-x relative grid gap-10 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <LogoMark full className="h-24 w-24 shrink-0" />
            <p className="font-serif text-2xl text-white">{site.name}</p>
          </div>
          <p className="mt-3 text-sm text-ceu-200">Médica · {site.crm}{site.rqe ? ` · RQE ${site.rqe}` : ''}</p>
          <p className="mt-1 text-sm text-ceu-200/80">{site.attendance}</p>
        </div>
        <nav aria-label="Temas" className="text-sm">
          <p className="mb-3 font-serif text-lg text-white">Temas</p>
          <ul className="space-y-2.5">
            {pillars.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="group inline-flex items-center gap-2 hover:text-white">
                  <PillarIcon name={p.icon} className="h-4 w-4 text-terra-300" /> {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 font-serif text-lg text-white">Contato</p>
          <ul className="space-y-2.5">
            <li>
              <a href={whatsappLink()} className="inline-flex items-center gap-2 hover:text-white" target="_blank" rel="noopener">
                <MessageCircle className="h-4 w-4 text-terra-300" /> {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagram} className="inline-flex items-center gap-2 hover:text-white" target="_blank" rel="noopener">
                <InstagramIcon className="h-4 w-4 text-terra-300" /> {site.instagramHandle}
              </a>
            </li>
            <li><Link href="/entrar" className="hover:text-white">Já tenho consulta — entrar</Link></li>
            <li><Link href="/privacidade" className="hover:text-white">Privacidade e LGPD</Link></li>
          </ul>
        </div>
      </div>
      <p className="container-x relative border-t border-white/10 py-6 text-xs leading-relaxed text-ceu-200/70">
        Conteúdo informativo e educativo, que não substitui a consulta médica. Resultados variam de pessoa para pessoa; não fazemos
        promessa de cura nem divulgamos marcas de produtos. Responsável técnica: {site.name}, {site.crm}. © {new Date().getFullYear()}
      </p>
    </footer>
  )
}
