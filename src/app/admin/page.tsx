import Link from 'next/link'
import { AlertTriangle, CalendarDays, ClipboardList, MessagesSquare, Users, UserPlus } from 'lucide-react'
import { getSessionProfile } from '@/lib/supabase/server'
import { ScheduleForm, StatusButtons } from '@/components/admin/ScheduleForm'
import { STAGES, type Appointment, type HealthEntry, type Profile } from '@/lib/types'
import { fmtDate, fmtDateTime, waLink } from '@/lib/format'

export default async function AdminHome() {
  const { supabase } = await getSessionProfile()
  const now = new Date()
  const in7 = new Date(now.getTime() + 7 * 864e5)

  const [{ data: patients }, { data: requests }, { data: upcoming }, { data: healthNew }] = await Promise.all([
    supabase.from('profiles').select('id, full_name, stage, created_at, main_complaint, interests').eq('role', 'patient').order('created_at', { ascending: false }),
    supabase.from('appointments').select('*, profiles(full_name, phone)').eq('status', 'solicitada').order('created_at'),
    supabase
      .from('appointments')
      .select('*, profiles(full_name, phone)')
      .eq('status', 'confirmada')
      .gte('scheduled_at', new Date(now.getTime() - 3 * 3600e3).toISOString())
      .order('scheduled_at')
      .limit(15),
    supabase
      .from('health_entries')
      .select('*, profiles(full_name)')
      .is('reviewed_at', null)
      .order('flag', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(10),
  ])
  const updates = (healthNew ?? []) as HealthEntry[]
  const list = (patients ?? []) as Pick<Profile, 'id' | 'full_name' | 'stage' | 'created_at' | 'main_complaint' | 'interests'>[]
  const reqs = (requests ?? []) as Appointment[]
  const next = (upcoming ?? []) as Appointment[]
  const weekCount = next.filter((a) => a.scheduled_at && new Date(a.scheduled_at) <= in7).length
  const newCount = list.filter((p) => p.stage === 'novo').length

  const stats = [
    { label: 'Pacientes', value: list.length, icon: Users },
    { label: 'Novos cadastros', value: newCount, icon: UserPlus },
    { label: 'Solicitações pendentes', value: reqs.length, icon: ClipboardList },
    { label: 'Consultas em 7 dias', value: weekCount, icon: CalendarDays },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Painel da médica</p>
        <h1 className="mt-2 text-3xl text-salvia-900">Visão geral</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card flex items-center gap-4 bg-white">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-salvia-50 text-salvia-700"><s.icon className="h-5 w-5" /></span>
            <div>
              <p className="font-serif text-3xl text-salvia-900">{s.value}</p>
              <p className="text-xs text-salvia-900/60">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {updates.length > 0 && (
        <section className="card border-terra-300 bg-white">
          <h2 className="flex items-center gap-2 text-xl text-salvia-900">
            <MessagesSquare className="h-5 w-5 text-terra-500" /> Novidades no histórico de saúde
          </h2>
          <ul className="mt-3 divide-y divide-areia">
            {updates.map((u) => (
              <li key={u.id} className="py-2.5">
                <Link href={`/admin/pacientes/${u.patient_id}`} className="flex items-start gap-3 hover:underline">
                  {u.flag ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" /> : <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-terra-500" />}
                  <span className="text-sm">
                    <strong className="text-salvia-900">{u.profiles?.full_name}</strong>{' '}
                    <span className="text-salvia-900/70">{u.summary}</span>
                    <span className="ml-2 text-xs text-salvia-900/40">{fmtDate(u.created_at)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card bg-white">
          <h2 className="text-xl text-salvia-900">Solicitações de consulta</h2>
          {reqs.length === 0 ? (
            <p className="mt-3 text-sm text-salvia-900/60">Nenhuma solicitação pendente.</p>
          ) : (
            <ul className="mt-3 divide-y divide-areia">
              {reqs.map((a) => (
                <li key={a.id} className="space-y-2 py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link href={`/admin/pacientes/${a.patient_id}`} className="font-medium text-salvia-900 hover:underline">{a.profiles?.full_name}</Link>
                    <span className="text-xs text-salvia-700">
                      {a.kind === 'primeira' ? '1ª consulta' : 'Retorno'} · {a.modality} · {a.preferred_period ?? '—'} · {fmtDate(a.created_at)}
                    </span>
                  </div>
                  {a.patient_message && <p className="text-sm italic text-salvia-900/70">“{a.patient_message}”</p>}
                  <div className="flex flex-wrap items-center gap-3">
                    <ScheduleForm appointmentId={a.id} patientId={a.patient_id} />
                    {waLink(a.profiles?.phone ?? null) && (
                      <a href={waLink(a.profiles?.phone ?? null)!} target="_blank" rel="noopener" className="text-xs text-terra-700 underline">WhatsApp</a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card bg-white">
          <div className="flex items-center justify-between">
            <h2 className="text-xl text-salvia-900">Próximas consultas</h2>
            <Link href="/admin/agenda" className="text-sm text-terra-700">Ver agenda</Link>
          </div>
          {next.length === 0 ? (
            <p className="mt-3 text-sm text-salvia-900/60">Nenhuma consulta confirmada.</p>
          ) : (
            <ul className="mt-3 divide-y divide-areia">
              {next.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div>
                    <p className="font-medium text-salvia-900">{fmtDateTime(a.scheduled_at)}</p>
                    <Link href={`/admin/pacientes/${a.patient_id}`} className="text-sm text-salvia-900/70 hover:underline">
                      {a.profiles?.full_name} · {a.kind === 'primeira' ? '1ª consulta' : 'Retorno'} · {a.modality}
                    </Link>
                  </div>
                  <StatusButtons appointmentId={a.id} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="card bg-white">
        <div className="flex items-center justify-between">
          <h2 className="text-xl text-salvia-900">Pacientes por etapa</h2>
          <Link href="/admin/pacientes" className="text-sm text-terra-700">Todos os pacientes</Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-5">
          {STAGES.map((s) => {
            const inStage = list.filter((p) => p.stage === s.value)
            return (
              <div key={s.value} className="rounded-xl bg-creme p-3">
                <div className="flex items-center justify-between">
                  <span className={`chip ${s.color}`}>{s.label}</span>
                  <span className="text-sm text-salvia-900/60">{inStage.length}</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {inStage.slice(0, 6).map((p) => (
                    <li key={p.id}>
                      <Link href={`/admin/pacientes/${p.id}`} className="block rounded-lg bg-white px-3 py-2 text-sm shadow-sm hover:shadow">
                        <span className="font-medium text-salvia-900">{p.full_name || 'Sem nome'}</span>
                        {p.main_complaint && <span className="mt-0.5 line-clamp-1 block text-xs text-salvia-900/60">{p.main_complaint}</span>}
                      </Link>
                    </li>
                  ))}
                  {inStage.length > 6 && (
                    <li><Link href={`/admin/pacientes?etapa=${s.value}`} className="text-xs text-terra-700">+ {inStage.length - 6} pacientes</Link></li>
                  )}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
