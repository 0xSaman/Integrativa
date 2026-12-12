import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Lock, MessageCircle, Share2, Trash2 } from 'lucide-react'
import { getSessionProfile } from '@/lib/supabase/server'
import { WellbeingChart } from '@/components/Sparkline'
import { StageTrack } from '@/components/StageTrack'
import { ScheduleForm, StatusButtons } from '@/components/admin/ScheduleForm'
import { APPOINTMENT_STATUS, INTERESTS, STAGES, type Appointment, type Checkin, type Note, type Profile } from '@/lib/types'
import { age, fmtDate, fmtDateTime, waLink } from '@/lib/format'
import { addNote, createAppointment, deleteNote, setStage } from '../../actions'

export default async function PacienteDetalhe({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { supabase } = await getSessionProfile()
  const [{ data: p }, { data: appts }, { data: notes }, { data: checkins }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', id).single(),
    supabase.from('appointments').select('*').eq('patient_id', id).order('created_at', { ascending: false }),
    supabase.from('notes').select('*').eq('patient_id', id).order('created_at', { ascending: false }),
    supabase.from('checkins').select('*').eq('patient_id', id).order('day', { ascending: false }).limit(90),
  ])
  if (!p) notFound()
  const patient = p as Profile
  const appointments = (appts ?? []) as Appointment[]
  const evolution = (notes ?? []) as Note[]
  const diary = (checkins ?? []) as Checkin[]
  const wa = waLink(patient.phone)
  const a = age(patient.birth_date)

  const field = (label: string, value: string | null) => (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-salvia-700">{label}</dt>
      <dd className="mt-1 whitespace-pre-line text-sm text-salvia-900">{value || <span className="text-salvia-900/40">Não informado</span>}</dd>
    </div>
  )

  return (
    <div className="space-y-6">
      <Link href="/admin/pacientes" className="inline-flex items-center gap-1 text-sm text-salvia-700"><ArrowLeft className="h-4 w-4" /> Pacientes</Link>

      <section className="card bg-white">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <h1 className="text-3xl text-salvia-900">{patient.full_name || 'Sem nome'}</h1>
            <p className="mt-1 text-sm text-salvia-900/70">
              {[a ? `${a} anos` : null, patient.city, patient.email, patient.phone].filter(Boolean).join(' · ')}
            </p>
            <p className="mt-1 text-xs text-salvia-900/50">
              Cadastro em {fmtDate(patient.created_at)} · Consentimento LGPD: {patient.consent_lgpd_at ? fmtDate(patient.consent_lgpd_at) : 'não registrado'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {wa && <a href={wa} target="_blank" rel="noopener" className="btn-ghost"><MessageCircle className="h-4 w-4" /> WhatsApp</a>}
            <form action={setStage} className="flex items-center gap-2">
              <input type="hidden" name="patient_id" value={patient.id} />
              <select name="stage" defaultValue={patient.stage} className="input py-2">
                {STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <button className="btn-primary">Atualizar etapa</button>
            </form>
          </div>
        </div>
        <div className="mt-6"><StageTrack stage={patient.stage} /></div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <section className="card bg-white">
          <h2 className="text-xl text-salvia-900">Ficha de saúde (anamnese)</h2>
          <dl className="mt-4 space-y-4">
            {field('Queixa principal', patient.main_complaint)}
            {field('Histórico de saúde', patient.health_history)}
            {field('Medicamentos e suplementos', patient.medications)}
            {field('Alergias', patient.allergies)}
            {field('Objetivos', patient.goals)}
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-salvia-700">Interesses</dt>
              <dd className="mt-1 flex flex-wrap gap-1">
                {(patient.interests ?? []).length
                  ? patient.interests!.map((i) => <span key={i} className="chip bg-areia text-salvia-900">{INTERESTS.find((x) => x.value === i)?.label ?? i}</span>)
                  : <span className="text-sm text-salvia-900/40">Não informado</span>}
              </dd>
            </div>
          </dl>
        </section>

        <section className="card bg-white">
          <h2 className="text-xl text-salvia-900">Evolução clínica</h2>
          <form action={addNote} className="mt-4 space-y-3">
            <input type="hidden" name="patient_id" value={patient.id} />
            <textarea name="content" rows={4} required className="input" placeholder="Registro da consulta, conduta, plano, metas…" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-4 text-sm">
                <label className="flex items-center gap-1.5"><input type="radio" name="visibility" value="private" defaultChecked className="accent-salvia-700" /> <Lock className="h-3.5 w-3.5" /> Privado</label>
                <label className="flex items-center gap-1.5"><input type="radio" name="visibility" value="shared" className="accent-salvia-700" /> <Share2 className="h-3.5 w-3.5" /> Compartilhar com paciente</label>
              </div>
              <button className="btn-primary">Registrar</button>
            </div>
          </form>
          <ul className="mt-5 max-h-[460px] space-y-4 overflow-y-auto pr-1">
            {evolution.map((n) => (
              <li key={n.id} className={`rounded-xl border p-3 ${n.visibility === 'shared' ? 'border-salvia-300 bg-salvia-50' : 'border-areia bg-creme/60'}`}>
                <div className="flex items-center justify-between text-xs text-salvia-700">
                  <span className="flex items-center gap-1">
                    {n.visibility === 'shared' ? <Share2 className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                    {fmtDateTime(n.created_at)} · {n.visibility === 'shared' ? 'Visível ao paciente' : 'Privado'}
                  </span>
                  <form action={deleteNote}>
                    <input type="hidden" name="note_id" value={n.id} />
                    <button aria-label="Excluir registro" className="text-salvia-900/40 hover:text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
                  </form>
                </div>
                <p className="mt-2 whitespace-pre-line text-sm text-salvia-900">{n.content}</p>
              </li>
            ))}
            {evolution.length === 0 && <li className="text-sm text-salvia-900/60">Nenhum registro ainda.</li>}
          </ul>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card bg-white">
          <h2 className="text-xl text-salvia-900">Consultas</h2>
          <ul className="mt-3 divide-y divide-areia">
            {appointments.map((ap) => (
              <li key={ap.id} className="space-y-2 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm">
                    <p className="font-medium text-salvia-900">{ap.scheduled_at ? fmtDateTime(ap.scheduled_at) : `Solicitada em ${fmtDate(ap.created_at)} · ${ap.preferred_period ?? ''}`}</p>
                    <p className="text-salvia-900/60">{ap.kind === 'primeira' ? '1ª consulta' : 'Retorno'} · {ap.modality}</p>
                  </div>
                  <span className={`chip ${APPOINTMENT_STATUS[ap.status].color}`}>{APPOINTMENT_STATUS[ap.status].label}</span>
                </div>
                {ap.patient_message && <p className="text-sm italic text-salvia-900/70">“{ap.patient_message}”</p>}
                {ap.status === 'solicitada' && <ScheduleForm appointmentId={ap.id} patientId={patient.id} />}
                {ap.status === 'confirmada' && <StatusButtons appointmentId={ap.id} />}
              </li>
            ))}
            {appointments.length === 0 && <li className="py-3 text-sm text-salvia-900/60">Nenhuma consulta.</li>}
          </ul>
          <form action={createAppointment} className="mt-4 grid gap-3 rounded-xl bg-creme p-4 sm:grid-cols-2">
            <p className="text-sm font-medium text-salvia-900 sm:col-span-2">Agendar nova consulta</p>
            <input type="hidden" name="patient_id" value={patient.id} />
            <input type="datetime-local" name="scheduled_at" required className="input sm:col-span-2" />
            <select name="kind" defaultValue="retorno" className="input">
              <option value="retorno">Retorno</option>
              <option value="primeira">Primeira consulta</option>
            </select>
            <select name="modality" className="input">
              <option value="online">Online</option>
              <option value="presencial">Presencial</option>
            </select>
            <button className="btn-primary sm:col-span-2 sm:justify-self-start">Agendar</button>
          </form>
        </section>

        <section className="card bg-white">
          <h2 className="text-xl text-salvia-900">Diário de bem-estar</h2>
          <div className="mt-4"><WellbeingChart checkins={diary} /></div>
          {diary.length > 0 && (
            <div className="mt-4 max-h-72 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-salvia-700">
                  <tr><th className="py-1">Data</th><th>Energia</th><th>Sono</th><th>Humor</th><th>Dor</th><th>Peso</th><th>Nota</th></tr>
                </thead>
                <tbody className="divide-y divide-areia text-salvia-900">
                  {diary.map((c) => (
                    <tr key={c.id}>
                      <td className="py-1.5">{new Date(c.day + 'T12:00').toLocaleDateString('pt-BR')}</td>
                      <td>{c.energy ?? '–'}</td><td>{c.sleep ?? '–'}</td><td>{c.mood ?? '–'}</td><td>{c.pain ?? '–'}</td>
                      <td>{c.weight ?? '–'}</td><td className="max-w-[160px] truncate">{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
