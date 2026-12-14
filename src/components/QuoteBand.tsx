import type { Quote } from '@/lib/site'

export function QuoteBand({ quote, dark = false }: { quote: Quote; dark?: boolean }) {
  return (
    <figure
      className={`relative overflow-hidden rounded-[2.5rem] px-8 py-14 text-center sm:px-16 ${
        dark ? 'bg-salvia-900 text-white' : 'bg-gradient-to-br from-ceu-100 via-creme to-salvia-100 text-salvia-900'
      }`}
    >
      <svg viewBox="0 0 48 36" className="mx-auto mb-5 h-8 w-11 text-terra-500" aria-hidden>
        <path fill="currentColor" d="M0 36V22C0 9.6 6.4 2.2 19 0l1.6 5C13.4 7 10.2 11.2 10 17h9v19H0Zm27 0V22C27 9.6 33.4 2.2 46 0l1.6 5c-7.2 2-10.4 6.2-10.6 12h9v19H27Z" />
      </svg>
      <blockquote className="mx-auto max-w-3xl font-serif text-2xl leading-snug sm:text-[34px] sm:leading-tight">{quote.text}</blockquote>
      <figcaption className={`mt-4 text-sm ${dark ? 'text-terra-300' : 'text-terra-700'}`}>{quote.author}</figcaption>
    </figure>
  )
}
