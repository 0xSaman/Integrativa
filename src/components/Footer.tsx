import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { pillars, site, whatsappLink } from '@/lib/site'

export function Footer() {
  return (
    <footer className="mt-24 bg-salvia-900 text-salvia-100">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl text-creme">{site.name}</p>
          <p className="mt-1 text-sm">Médica — {site.crm}{site.rqe ? ` | RQE ${site.rqe}` : ''}</p>
          <p className="mt-3 text-sm text-salvia-300">{site.attendance}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-medium text-creme">Conteúdos</p>
          <ul className="space-y-2">
            {pillars.map((p) => (
              <li key={p.slug}><Link href={`/${p.slug}`} className="hover:text-creme">{p.title}</Link></li>
            ))}
            <li><Link href="/privacidade" className="hover:text-creme">Privacidade e LGPD</Link></li>
            <li><Link href="/entrar" className="hover:text-creme">Já tenho consulta — entrar</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-medium text-creme">Contato</p>
          <a href={whatsappLink()} className="flex items-center gap-2 hover:text-creme" target="_blank" rel="noopener">
            <MessageCircle className="h-4 w-4" /> {site.whatsappDisplay}
          </a>
          <a href={site.instagram} className="mt-2 flex items-center gap-2 hover:text-creme" target="_blank" rel="noopener">
            <InstagramIcon className="h-4 w-4" /> {site.instagramHandle}
          </a>
        </div>
      </div>
      <div className="border-t border-salvia-700">
        <p className="container-x py-5 text-xs leading-relaxed text-salvia-300">
          Conteúdo de caráter informativo e educativo, que não substitui consulta médica. Resultados variam de pessoa
          para pessoa. Não fazemos promessa de cura nem divulgamos marcas de produtos. Responsável técnica: {site.name},{' '}
          {site.crm}. © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
