import Link from 'next/link'
import { MessagesSquare } from 'lucide-react'
import { fmtDate } from '@/lib/format'

export function HealthCta({ firstTime, lastUpdate = null }: { firstTime: boolean; lastUpdate?: string | null }) {
  return (
    <section className={`card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${firstTime ? 'border-terra-300 bg-white' : 'bg-white'}`}>
      <div className="flex gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-terra-300/30 text-terra-700">
          <MessagesSquare className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xl text-salvia-900">Conte-me sobre Você</h2>
          <p className="mt-1 text-sm text-salvia-900/70">
            {firstTime
              ? 'Uma conversa com a assistente da doutora para conhecer a sua história de saúde antes da consulta. Leva cerca de 15 minutos e você pode pausar quando quiser.'
              : `Lembrou de algo? Conte quando quiser — a doutora é avisada.${lastUpdate ? ` Última atualização: ${fmtDate(lastUpdate)}.` : ''}`}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Link href="/paciente/entrevista" className="btn-terra">{firstTime ? 'Começar conversa' : 'Acrescentar informação'}</Link>
        <Link href="/paciente/ficha" className="btn-ghost">{firstTime ? 'Usar formulário' : 'Ver ficha'}</Link>
      </div>
    </section>
  )
}
