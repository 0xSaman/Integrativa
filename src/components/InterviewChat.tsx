'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, SendHorizontal, Sparkles } from 'lucide-react'
import type { InterviewMessage } from '@/lib/types'

type Msg = Pick<InterviewMessage, 'role' | 'content'> & { id?: string }

export function InterviewChat({ hasConsent }: { hasConsent: boolean }) {
  const [consent, setConsent] = useState(hasConsent)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedCount, setSavedCount] = useState(0)
  const endRef = useRef<HTMLDivElement>(null)

  async function call(body: object) {
    const r = await fetch('/api/entrevista', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const j = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(j.error || 'Algo deu errado. Tente novamente.')
    return j
  }

  useEffect(() => {
    if (!consent) return
    setBusy(true)
    call({ action: 'start' })
      .then((j) => setMessages(j.messages))
      .catch((e) => setError(e.message))
      .finally(() => setBusy(false))
  }, [consent])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, busy])

  async function accept() {
    setBusy(true)
    try {
      await call({ action: 'consent' })
      setConsent(true)
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault()
    const text = input.trim()
    if (!text || busy) return
    setInput('')
    setError(null)
    setMessages((m) => [...m, { role: 'user', content: text }])
    setBusy(true)
    try {
      const j = await call({ action: 'message', message: text })
      setMessages((m) => [...m, { role: 'assistant', content: j.reply }])
      if (j.updated) setSavedCount((c) => c + 1)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  if (!consent)
    return (
      <div className="card bg-white">
        <Sparkles className="h-6 w-6 text-terra-500" />
        <h2 className="mt-3 text-xl text-salvia-900">Antes de começar</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-salvia-900/80">
          <li>A entrevista é conduzida por uma inteligência artificial que organiza suas respostas para a médica.</li>
          <li>A assistente <strong>não faz diagnósticos nem indica tratamentos</strong> — isso é feito pela médica na consulta.</li>
          <li>Suas respostas são dados de saúde: ficam guardadas com segurança e são vistas apenas por você e pela médica. O texto é processado por um provedor de IA contratado, sem uso para treinar modelos.</li>
          <li>Em caso de urgência, não use o chat: ligue 192 (SAMU) ou procure um pronto-socorro.</li>
        </ul>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <button onClick={accept} disabled={busy} className="btn-primary">Concordo e quero começar</button>
          <Link href="/paciente/ficha" className="btn-ghost">Prefiro preencher o formulário</Link>
        </div>
      </div>
    )

  return (
    <div className="card flex h-[70vh] min-h-[460px] flex-col bg-white p-0">
      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {messages.map((m, i) => (
          <div key={m.id ?? i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <p
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === 'user' ? 'rounded-br-md bg-salvia-700 text-creme' : 'rounded-bl-md bg-salvia-50 text-salvia-900'
              }`}
            >
              {m.content}
            </p>
          </div>
        ))}
        {busy && (
          <div className="flex justify-start">
            <span className="rounded-2xl rounded-bl-md bg-salvia-50 px-4 py-3 text-sm text-salvia-700">
              <span className="animate-pulse">digitando…</span>
            </span>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="border-t border-areia p-3">
        {error && <p className="mb-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}
        {savedCount > 0 && (
          <p className="mb-2 flex items-center gap-1.5 text-xs text-salvia-700">
            <CheckCircle2 className="h-3.5 w-3.5" /> Ficha atualizada · <Link href="/paciente/ficha" className="underline">ver minha ficha</Link>
          </p>
        )}
        <form onSubmit={send} className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) send(e)
            }}
            rows={2}
            placeholder="Escreva sua resposta…"
            className="input flex-1 resize-none"
          />
          <button disabled={busy || !input.trim()} className="btn-primary h-11 w-11 p-0" aria-label="Enviar">
            <SendHorizontal className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
