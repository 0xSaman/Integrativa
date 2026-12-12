import { Quote as QuoteIcon } from 'lucide-react'
import type { Quote } from '@/lib/site'

export function QuoteBand({ quote, dark = false }: { quote: Quote; dark?: boolean }) {
  return (
    <figure className={`rounded-3xl px-8 py-12 text-center sm:px-16 ${dark ? 'bg-salvia-700 text-creme' : 'bg-areia text-salvia-900'}`}>
      <QuoteIcon className={`mx-auto mb-4 h-7 w-7 ${dark ? 'text-terra-300' : 'text-terra-500'}`} strokeWidth={1.5} />
      <blockquote className="mx-auto max-w-3xl font-serif text-2xl leading-snug sm:text-3xl">“{quote.text}”</blockquote>
      <figcaption className={`mt-4 text-sm ${dark ? 'text-salvia-100' : 'text-salvia-700'}`}>— {quote.author}</figcaption>
    </figure>
  )
}
