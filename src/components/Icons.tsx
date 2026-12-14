import Link from 'next/link'
import type { Pillar } from '@/lib/site'
import { pillars } from '@/lib/site'

/** Ícones de traço desenhados para os 4 temas do portal (redesenham no hover via .draw) */
export function PillarIcon({ name, className }: { name: Pillar['icon']; className?: string }) {
  const common = {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: `draw ${className ?? ''}`,
    'aria-hidden': true,
  }
  switch (name) {
    case 'leaf': // Medicina Integrativa — a pessoa no centro, envolta por folhas
      return (
        <svg {...common}>
          <circle cx="16" cy="11" r="3.2" />
          <path d="M10.5 24c.8-4.2 3-6.4 5.5-6.4s4.7 2.2 5.5 6.4" />
          <path d="M6 20c-2.6-5.6-.6-11.6 4.6-14.2" />
          <path d="M26 20c2.6-5.6.6-11.6-4.6-14.2" />
          <path d="M6.2 13.5c1.8.2 3 1.2 3.4 3" />
          <path d="M25.8 13.5c-1.8.2-3 1.2-3.4 3" />
        </svg>
      )
    case 'sprout': // A Natureza Cura — broto e gota
      return (
        <svg {...common}>
          <path d="M16 27V15" />
          <path d="M16 17c0-5.2-3.4-8.2-9-8.2 0 5.2 3.6 8.2 9 8.2Z" />
          <path d="M16 14c0-4.6 3-7.4 8.4-7.4 0 4.6-3.2 7.4-8.4 7.4Z" />
          <path d="M10 27h12" />
          <path d="M24 17.5c1.4 1.8 2 2.9 2 3.8a2 2 0 0 1-4 0c0-.9.6-2 2-3.8Z" />
        </svg>
      )
    case 'flower': // Cannabis medicinal — folha estilizada
      return (
        <svg {...common}>
          <path d="M16 28V17" />
          <path d="M16 17c-1.6-4-1.6-8.6 0-12.6 1.6 4 1.6 8.6 0 12.6Z" />
          <path d="M16 17c-3.4-1.8-5.8-5-6.8-9.2 3.6 1.4 6 4.8 6.8 9.2Z" />
          <path d="M16 17c3.4-1.8 5.8-5 6.8-9.2-3.6 1.4-6 4.8-6.8 9.2Z" />
          <path d="M16 17.4c-3.6.2-6.8-1-9.4-3.4 3.6-.6 6.8.6 9.4 3.4Z" />
          <path d="M16 17.4c3.6.2 6.8-1 9.4-3.4-3.6-.6-6.8.6-9.4 3.4Z" />
        </svg>
      )
    case 'hourglass': // Menos é Mais — ampulheta com lua
      return (
        <svg {...common}>
          <path d="M9 5h14" />
          <path d="M9 27h14" />
          <path d="M10.5 5c0 5 5.5 6.6 5.5 11s-5.5 6-5.5 11" />
          <path d="M21.5 5c0 5-5.5 6.6-5.5 11s5.5 6 5.5 11" />
          <path d="M13 23.5c1.6-1.2 4.4-1.2 6 0" />
        </svg>
      )
  }
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="lm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9FCBDD" />
          <stop offset=".55" stopColor="#A9CDB8" />
          <stop offset="1" stopColor="#E7BFA6" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="url(#lm)" />
      <path d="M20 30V18M20 20c0-5-3-8-8-8 0 5 3 8 8 8ZM20 18c0-4.4 2.8-7 7.6-7 0 4.4-3 7-7.6 7Z" fill="none" stroke="#1F3D38" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  )
}

/** Fundo de aurora em tons pastel (azul, verde, cobre), em movimento lento */
export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -left-[10%] top-[5%] h-[60%] w-[60%] animate-aurora rounded-full bg-ceu-200/70 blur-3xl" />
      <div className="absolute right-[-5%] top-[25%] h-[55%] w-[55%] animate-aurora rounded-full bg-salvia-100 blur-3xl [animation-delay:-6s]" />
      <div className="absolute bottom-[-10%] left-[25%] h-[45%] w-[45%] animate-aurora rounded-full bg-terra-300/45 blur-3xl [animation-delay:-12s]" />
    </div>
  )
}

const ORBIT_TINT = ['bg-ceu-100 text-ceu-700', 'bg-salvia-100 text-salvia-700', 'bg-terra-300/40 text-terra-700', 'bg-ceu-50 text-salvia-900']

/** Destaque do topo: os quatro caminhos de cuidado orbitando a pessoa */
export function HeroOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      {/* aurora no centro */}
      <div className="absolute inset-[16%] animate-pop overflow-hidden rounded-full [animation-delay:.2s]">
        <div className="absolute inset-0 bg-gradient-to-br from-ceu-200 via-salvia-100 to-terra-300/70" />
        <div className="absolute -left-1/4 top-0 h-3/4 w-3/4 animate-aurora rounded-full bg-ceu-300/60 blur-2xl" />
        <div className="absolute -bottom-1/4 right-0 h-3/4 w-3/4 animate-aurora rounded-full bg-terra-300/70 blur-2xl [animation-delay:-9s]" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="animate-breathe text-center">
            <LogoMark className="mx-auto h-14 w-14 drop-shadow-sm" />
            <p className="mt-3 font-serif text-xl text-salvia-900">corpo, mente</p>
            <p className="font-serif text-xl text-salvia-900">e natureza</p>
          </div>
        </div>
      </div>
      {/* anel */}
      <div className="absolute inset-[4%] animate-pop rounded-full border border-dashed border-ceu-300/80 [animation-delay:.1s]" />
      {/* ícones em órbita */}
      <div className="absolute inset-[4%] animate-orbit">
        {pillars.map((p, i) => {
          const angle = (i / pillars.length) * 2 * Math.PI - Math.PI / 2
          const x = 50 + 50 * Math.cos(angle)
          const y = 50 + 50 * Math.sin(angle)
          return (
            <div key={p.slug} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <div className="animate-unorbit">
                <Link
                  href={`/${p.slug}`}
                  className={`group relative grid h-16 w-16 animate-pop place-items-center rounded-full shadow-[0_10px_30px_-12px_rgba(28,54,64,.35)] ring-4 ring-creme transition hover:scale-110 sm:h-[72px] sm:w-[72px] ${ORBIT_TINT[i]}`}
                  style={{ animationDelay: `${0.5 + i * 0.15}s` }}
                  aria-label={p.title}
                >
                  <PillarIcon name={p.icon} className="h-8 w-8" />
                  <span className="pointer-events-none absolute top-full mt-2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-medium text-tinta opacity-0 shadow transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    {p.title}
                  </span>
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
