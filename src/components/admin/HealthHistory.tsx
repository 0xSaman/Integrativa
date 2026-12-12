import { Bot, CheckCheck, UserRound } from 'lucide-react'
import { HEALTH_FIELDS, labelOf, type HealthRecord } from '@/lib/health'
import type { HealthEntry, InterviewMessage, Profile } from '@/lib/types'
import { fmtDateTime } from '@/lib/format'
import { markHealthReviewed } from '@/app/admin/actions'

export function HealthRecordView({ patient }: { patient: Profile }) {
  const r: HealthRecord = patient.health_record ?? {}
  const filled = HEALTH_FIELDS.filter((f) => (r[f.key] ?? '').trim())
  const legacy = !filled.length && (patient.main_complaint || patient.medications || patient.allergies)
  return (
    <section className="card bg-white">
      <h2 className="text-xl text-salvia-900">Ficha de saúde</h2>
      {filled.length === 0 && !legacy && <p className="mt-3 text-sm text-salvia-900/50">Paciente ainda não preencheu a ficha nem fez a entrevista.</p>}
      <dl className="mt-4 space-y-4">
        {filled.map((f) => (
          <div key={f.key}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-salvia-700">{f.label}</dt>
            <dd className="mt-1 whitespace-pre-line text-sm text-salvia-900">{r[f.key]}</dd>
          </div>
        ))}
        {legacy && (
          <>
            {[['Queixa principal', patient.main_complaint], ['Histórico', patient.health_history], ['Medicamentos', patient.medications], ['Alergias', patient.allergies], ['Objetivos', patient.goals]]
              .filter(([, v]) => v)
              .map(([l, v]) => (
                <div key={l}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-salvia-700">{l}</dt>
                  <dd className="mt-1 whitespace-pre-line text-sm text-salvia-900">{v}</dd>
                </div>
              ))}
          </>
        )}
      </dl>
    </section>
  )
}

export function HealthTimeline({ patientId, entries }: { patientId: string; entries: HealthEntry[] }) {
  const unread = entries.filter((e) => !e.reviewed_at).length
  return (
    <section className="card bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl text-salvia-900">
          Histórico de saúde
          {unread > 0 && <span className="chip bg-terra-500 text-white">{unread} novo{unread > 1 ? 's' : ''}</span>}
        </h2>
        {unread > 0 && (
          <form action={markHealthReviewed}>
            <input type="hidden" name="patient_id" value={patientId} />
            <button className="btn-ghost px-3 py-1.5 text-xs"><CheckCheck className="h-3.5 w-3.5" /> Marcar como lido</button>
          </form>
        )}
      </div>
      {entries.length === 0 && <p className="mt-3 text-sm text-salvia-900/50">Sem atualizações ainda.</p>}
      <ol className="mt-4 max-h-[460px] space-y-3 overflow-y-auto pr-1">
        {entries.map((e) => (
          <li key={e.id} className={`rounded-xl border p-3 ${'resumo' in (e.changes ?? {}) ? 'border-salvia-300 bg-salvia-50' : e.reviewed_at ? 'border-areia bg-creme/50' : 'border-terra-300 bg-terra-300/10'}`}>
            <div className="flex items-center gap-2 text-xs text-salvia-700">
              {e.source === 'ia' ? <Bot className="h-3.5 w-3.5" /> : <UserRound className="h-3.5 w-3.5" />}
              <span>{e.source === 'ia' ? 'Conte-me sobre Você (IA)' : e.source === 'paciente' ? 'Paciente (formulário)' : 'Médica'}</span>
              <span>· {fmtDateTime(e.created_at)}</span>
              {!e.reviewed_at && <span className="ml-auto h-2 w-2 rounded-full bg-terra-500" aria-label="Não lido" />}
            </div>
            <p className="mt-1 text-sm text-salvia-900">{e.summary}</p>
            {Object.keys(e.changes ?? {}).length > 0 && (
              <details className="mt-2 text-xs" open={'resumo' in e.changes}>
                <summary className="cursor-pointer text-salvia-700">{'resumo' in e.changes ? 'Resumo da entrevista' : 'Ver o que mudou'}</summary>
                <dl className="mt-2 space-y-2">
                  {Object.entries(e.changes).map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-salvia-700">{labelOf(k)}</dt>
                      <dd className="whitespace-pre-line text-salvia-900">{v || <em className="text-salvia-900/50">(apagado)</em>}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

export function InterviewTranscript({ messages }: { messages: InterviewMessage[] }) {
  return (
    <section className="card bg-white">
      <details>
        <summary className="cursor-pointer text-xl text-salvia-900">
          Conversa “Conte-me sobre Você” <span className="text-sm text-salvia-900/50">({messages.length} mensagens)</span>
        </summary>
        <div className="mt-4 max-h-[520px] space-y-2 overflow-y-auto pr-1">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.role === 'user' ? 'bg-salvia-100 text-salvia-900' : 'bg-creme text-salvia-900/80'}`}>
                <p className="whitespace-pre-line">{m.content}</p>
                <p className="mt-1 text-[10px] text-salvia-900/40">{m.role === 'user' ? 'Paciente' : 'Assistente'} · {fmtDateTime(m.created_at)}</p>
              </div>
            </div>
          ))}
          {messages.length === 0 && <p className="text-sm text-salvia-900/50">O paciente ainda não iniciou a entrevista.</p>}
        </div>
      </details>
    </section>
  )
}
