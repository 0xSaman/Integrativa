'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { InstagramIcon } from './Icons'
import type { IgQuote } from '@/lib/instagram-quotes'

const size = (t: string) => (t.length > 200 ? 'text-[13px] leading-snug' : t.length > 110 ? 'text-[14.5px] leading-snug' : 'text-[17px] leading-snug')

/** Cartão com as frases do Instagram da doutora, alternando sozinho */
export function InstagramQuotes({ quotes, interval = 8000, className = '' }: { quotes: IgQuote[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (d: number) => setI((n) => (n + d + quotes.length) % quotes.length)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % quotes.length), interval)
    return () => clearInterval(t)
  }, [paused, interval, quotes.length])

  const q = quotes[i]
  return (
    <figure
      className={`rounded-3xl border border-white/70 bg-white/90 p-5 shadow-[0_20px_44px_-24px_rgba(28,54,64,.5)] backdrop-blur-md ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carrossel"
      aria-label="Frases da Dra. Bianca no Instagram"
    >
      <svg viewBox="0 0 48 36" className="mx-auto h-3.5 w-5 text-terra-500" aria-hidden>
        <path fill="currentColor" d="M0 36V22C0 9.6 6.4 2.2 19 0l1.6 5C13.4 7 10.2 11.2 10 17h9v19H0Zm27 0V22C27 9.6 33.4 2.2 46 0l1.6 5c-7.2 2-10.4 6.2-10.6 12h9v19H27Z" />
      </svg>
      {/* todas empilhadas na mesma célula: o cartão fica com a altura da maior e não "pula" */}
      <div className="mt-2 grid" aria-live="polite">
        {quotes.map((x, n) => (
          <blockquote
            key={x.post}
            aria-hidden={n !== i}
            className={`col-start-1 row-start-1 flex flex-col justify-center whitespace-pre-line text-center font-serif text-salvia-900 transition-all duration-700 ${size(x.text)} ${
              n === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
            }`}
          >
            {x.text}
          </blockquote>
        ))}
      </div>
      <figcaption className="mt-2 flex items-end justify-between gap-3">
        <div className="flex items-center gap-1 text-tinta/50">
          <button onClick={() => go(-1)} className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-ceu-50 hover:text-salvia-900" aria-label="Frase anterior">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[2.6rem] text-center text-[11px] tabular-nums">{i + 1}/{quotes.length}</span>
          <button onClick={() => go(1)} className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-ceu-50 hover:text-salvia-900" aria-label="Próxima frase">
            <ChevronRight className="h-4 w-4" />
          </button>
          <a href={q.post} target="_blank" rel="noopener" className="ml-1 grid h-7 w-7 place-items-center rounded-full transition hover:bg-ceu-50 hover:text-terra-700" aria-label="Ver publicação no Instagram">
            <InstagramIcon className="h-3.5 w-3.5" />
          </a>
        </div>
        <span className="whitespace-nowrap text-right font-script text-[22px] leading-none text-terra-700">
          {q.author ?? 'Dra. Bianca Bragaglia'}
        </span>
      </figcaption>
    </figure>
  )
}
