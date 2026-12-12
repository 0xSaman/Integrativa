import Link from 'next/link'
import { getSessionProfile } from '@/lib/supabase/server'
import { StatusButtons } from '@/components/admin/ScheduleForm'
import { APPOINTMENT_STATUS, type Appointment } from '@/lib/types'

const dayKey = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })
const dayLabel = (key: string) =>
  new Date(key + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })
const time = (iso: string) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })

export default async function Agenda({ searchParams }: { searchParams: Promise<{ passadas?: string }> }) {
  const { passadas } = await searchParams
  const past = passadas === '1'
  const { supabase } = await getSessionProfile()
  const startOfToday = new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' }) + 'T00:00:00-03:00').toISOString()

  let q = supabase.from('appointments').select('*, profiles(full_name, phone)').not('scheduled_at', 'is', null)
  q = past ? q.lt('scheduled_at', startOfToday).order('scheduled_at', { ascending: false }).limit(100) : q.gte('scheduled_at', startOfToday).order('scheduled_at').limit(200)
  const { data } = await q
  const appts = (data ?? []) as Appointment[]

  const groups = new Map<string, Appointment[]>()
  for (const a of appts) {
    const k = dayKey(a.scheduled_at!)
    groups.set(k, [...(groups.get(k) ?? []), a])
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl text-salvia-900">Agenda</h1>
        <div className="flex gap-2 text-sm">
          <Link href="/admin/agenda" className={past ? 'btn-ghost' : 'btn-primary'}>Próximas</Link>
          <Link href="/admin/agenda?passadas=1" className={past ? 'btn-primary' : 'btn-ghost'}>Anteriores</Link>
        </div>
      </div>
      {groups.size === 0 && <p className="card bg-white text-salvia-900/60">Nenhuma consulta {past ? 'anterior' : 'agendada'}.</p>}
      {[...groups.entries()].map(([k, list]) => (
        <section key={k} className="card bg-white">
          <h2 className="text-lg capitalize text-salvia-900">{dayLabel(k)}</h2>
          <ul className="mt-3 divide-y divide-areia">
            {list.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-4">
                  <span className="w-14 font-serif text-xl text-terra-700">{time(a.scheduled_at!)}</span>
                  <div>
                    <Link href={`/admin/pacientes/${a.patient_id}`} className="font-medium text-salvia-900 hover:underline">{a.profiles?.full_name}</Link>
                    <p className="text-xs text-salvia-900/60">{a.kind === 'primeira' ? '1ª consulta' : 'Retorno'} · {a.modality}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`chip ${APPOINTMENT_STATUS[a.status].color}`}>{APPOINTMENT_STATUS[a.status].label}</span>
                  {a.status === 'confirmada' && <StatusButtons appointmentId={a.id} />}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
