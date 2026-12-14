'use client'

import { useEffect, useState } from 'react'
import type { Quote } from '@/lib/site'

export function QuoteRotator({ quotes, interval = 7000 }: { quotes: Quote[]; interval?: number }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % quotes.length), interval)
    return () => clearInterval(t)
  }, [paused, interval, quotes.length])

  return (
    <figure
      className="relative mx-auto max-w-3xl text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-live="polite"
    >
      <svg viewBox="0 0 48 36" className="mx-auto mb-6 h-9 w-12 text-terra-500" aria-hidden>
        <path fill="currentColor" d="M0 36V22C0 9.6 6.4 2.2 19 0l1.6 5C13.4 7 10.2 11.2 10 17h9v19H0Zm27 0V22C27 9.6 33.4 2.2 46 0l1.6 5c-7.2 2-10.4 6.2-10.6 12h9v19H27Z" />
      </svg>
      <div className="grid">
        {quotes.map((q, n) => (
          <div
            key={q.text}
            className={`col-start-1 row-start-1 transition-all duration-700 ${n === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
            aria-hidden={n !== i}
          >
            <blockquote className="font-serif text-[26px] leading-snug text-salvia-900 sm:text-4xl sm:leading-tight">{q.text}</blockquote>
            <figcaption className="mt-5 text-sm text-terra-700">{q.author}</figcaption>
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {quotes.map((q, n) => (
          <button
            key={q.text}
            onClick={() => setI(n)}
            aria-label={`Frase ${n + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${n === i ? 'w-8 bg-terra-500' : 'w-2 bg-ceu-300 hover:bg-ceu-500'}`}
          />
        ))}
      </div>
    </figure>
  )
}
