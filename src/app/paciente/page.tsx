import Link from 'next/link'
import { redirect } from 'next/navigation'
import { CalendarDays, MessageCircle, NotebookPen } from 'lucide-react'
import { getSessionProfile } from '@/lib/supabase/server'
import { AnamneseForm } from '@/components/AnamneseForm'
import { StageTrack } from '@/components/StageTrack'
import { WellbeingChart } from '@/components/Sparkline'
import { APPOINTMENT_STATUS, type Appointment, type Checkin, type Note } from '@/lib/types'
import { fmtDate, fmtDateTime } from '@/lib/format'
import { quotes, whatsappLink } from '@/lib/site'
import { requestAppointment, saveCheckin } from './actions'

const OK: Record<string, string> = {
  ficha: 'Ficha de saúde salva. Obrigada!',
  consulta: 'Solicitação enviada! Você receberá a confirmação do horário pelo WhatsApp.',
  diario: 'Registro do diário salvo.',
  senha: 'Senha atualizada.',
}

export default async function PacienteHome({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const { ok } = await searchParams
  const { supabase, user, profile } = await getSessionProfile()
  if (!user || !profile) redirect('/entrar')

  const [{ data: appts }, { data: notes }, { data: checkins }] = await Promise.all([
    supabase.from('appointments').select('*').eq('patient_id', user.id).order('created_at', { ascending: false }),
    supabase.from('notes').select('*').eq('patient_id', user.id).eq('visibility', 'shared').order('created_at', { ascending: false }),
    supabase.from('checkins').select('*').eq('patient_id', user.id).order('day', { ascending: false }).limit(60),
  ])
  const appointments = (appts ?? []) as Appointment[]
  const sharedNotes = (notes ?? []) as Note[]
  const diary = (checkins ?? []) as Checkin[]
  const pending = appointments.find((a) => a.status === 'solicitada' || a.status === 'confirmada')
  const firstName = profile.full_name.split(' ')[0] || 'paciente'
  const needsAnamnese = !profile.main_complaint
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })
  // A área de acompanhamento é liberada após a consulta ser confirmada (ou se a médica avançar a etapa)
  const unlocked =
    profile.role === 'admin' ||
    profile.stage !== 'novo' ||
    appointments.some((a) => a.status === 'confirmada' || a.status === 'realizada')

  if (!unlocked) {
    const requested = appointments.find((a) => a.status === 'solicitada')
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        {ok && OK[ok] && <p className="rounded-2xl bg-salvia-100 px-4 py-3 text-sm text-salvia-900">{OK[ok]}</p>}
        <section className="card bg-white">
          <p className="eyebrow">{requested ? 'Solicitação recebida' : 'Agendamento'}</p>
          <h1 className="mt-2 text-3xl text-salvia-900">
            {requested ? `Obrigada, ${firstName}! Estamos confirmando seu horário.` : `Olá, ${firstName}! Vamos agendar sua consulta.`}
          </h1>
          {requested ? (
            <div className="mt-4 space-y-3 text-salvia-900/80">
              <p>
                Você pediu uma consulta {requested.modality === 'online' ? 'online' : 'presencial'}
                {requested.preferred_period ? ` no período: ${requested.preferred_period.toLowerCase()}` : ''}. A equipe entra em
                contato pelo WhatsApp para confirmar. Assim que a consulta for confirmada, sua área de acompanhamento é liberada aqui.
              </p>
              <a href={whatsappLink('Olá! Fiz minha solicitação de consulta pelo site.')} target="_blank" rel="noopener" className="btn-ghost">
                <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
              </a>
            </div>
          ) : (
            <form action={requestAppointment} className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="modality">Modalidade</label>
                <select id="modality" name="modality" className="input">
                  <option value="online">Online (telemedicina)</option>
                  <option value="presencial">Presencial</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="preferred_period">Melhor período</label>
                <select id="preferred_period" name="preferred_period" className="input">
                  <option>Manhã</option>
                  <option>Tarde</option>
                  <option>Noite</option>
                  <option>Qualquer horário</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="patient_message">O que te traz à consulta? (opcional)</label>
                <textarea id="patient_message" name="patient_message" rows={3} className="input" />
              </div>
              <button className="btn-primary px-6 py-3 sm:col-span-2 sm:justify-self-start">Solicitar consulta</button>
            </form>
          )}
        </section>
        {requested && needsAnamnese && (
          <section className="card bg-white">
            <h2 className="text-2xl text-salvia-900">Enquanto isso: sua ficha de saúde</h2>
            <p className="mb-6 mt-1 text-sm text-salvia-900/70">Opcional, mas deixa sua primeira consulta muito mais produtiva.</p>
            <AnamneseForm profile={profile} />
          </section>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {ok && OK[ok] && <p className="rounded-2xl bg-salvia-100 px-4 py-3 text-sm text-salvia-900">{OK[ok]}</p>}

      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Minha jornada</p>
          <h1 className="mt-2 text-3xl text-salvia-900">Olá, {firstName}!</h1>
          <p className="mt-1 max-w-xl text-salvia-900/70">“{quotes[8].text}”</p>
        </div>
        <div className="w-full max-w-md">
          <StageTrack stage={profile.stage} />
        </div>
      </section>

      {needsAnamnese && (
        <section className="card border-terra-300 bg-white">
          <h2 className="text-2xl text-salvia-900">Primeiro passo: sua ficha de saúde</h2>
          <p className="mb-6 mt-1 text-sm text-salvia-900/70">Leva cerca de 5 minutos e torna sua primeira consulta muito mais produtiva.</p>
          <AnamneseForm profile={profile} />
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* CONSULTAS */}
        <section className="card bg-white lg:col-span-2">
          <h2 className="flex items-center gap-2 text-xl text-salvia-900"><CalendarDays className="h-5 w-5 text-terra-500" /> Consultas</h2>
          {pending ? (
            <div className="mt-4 rounded-xl bg-salvia-50 p-4">
              <span className={`chip ${APPOINTMENT_STATUS[pending.status].color}`}>{APPOINTMENT_STATUS[pending.status].label}</span>
              <p className="mt-2 font-medium text-salvia-900">
                {pending.kind === 'primeira' ? 'Primeira consulta' : 'Retorno'} · {pending.modality === 'online' ? 'Online' : 'Presencial'}
              </p>
              <p className="text-sm text-salvia-900/70">
                {pending.scheduled_at ? fmtDateTime(pending.scheduled_at) : `Aguardando confirmação${pending.preferred_period ? ` · preferência: ${pending.preferred_period}` : ''}`}
              </p>
              <a href={whatsappLink('Olá! Gostaria de falar sobre minha consulta.')} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1 text-sm text-terra-700">
                <MessageCircle className="h-4 w-4" /> Remarcar ou tirar dúvidas
              </a>
            </div>
          ) : (
            <form action={requestAppointment} className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="modality">Modalidade</label>
                <select id="modality" name="modality" className="input">
                  <option value="online">Online (telemedicina)</option>
                  <option value="presencial">Presencial</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="preferred_period">Melhor período</label>
                <select id="preferred_period" name="preferred_period" className="input">
                  <option>Manhã</option>
                  <option>Tarde</option>
                  <option>Noite</option>
                  <option>Qualquer horário</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="patient_message">Mensagem (opcional)</label>
                <textarea id="patient_message" name="patient_message" rows={2} className="input" placeholder="Algo que a médica deva saber antes?" />
              </div>
              <button className="btn-primary sm:col-span-2 sm:justify-self-start">Solicitar consulta</button>
            </form>
          )}
          {appointments.length > 0 && (
            <ul className="mt-5 divide-y divide-areia text-sm">
              {appointments.map((a) => (
                <li key={a.id} className="flex items-center justify-between py-2">
                  <span>{a.kind === 'primeira' ? 'Primeira consulta' : 'Retorno'} · {a.scheduled_at ? fmtDateTime(a.scheduled_at) : `solicitada em ${fmtDate(a.created_at)}`}</span>
                  <span className={`chip ${APPOINTMENT_STATUS[a.status].color}`}>{APPOINTMENT_STATUS[a.status].label}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ORIENTAÇÕES */}
        <section className="card bg-white">
          <h2 className="flex items-center gap-2 text-xl text-salvia-900"><NotebookPen className="h-5 w-5 text-terra-500" /> Orientações da Dra.</h2>
          {sharedNotes.length === 0 ? (
            <p className="mt-4 text-sm text-salvia-900/60">As orientações e o seu plano aparecerão aqui após a consulta.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {sharedNotes.map((n) => (
                <li key={n.id} className="border-l-2 border-salvia-300 pl-3">
                  <p className="text-xs text-salvia-700">{fmtDate(n.created_at)}</p>
                  <p className="whitespace-pre-line text-sm text-salvia-900">{n.content}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* DIÁRIO */}
      <section id="diario" className="card scroll-mt-24 bg-white">
        <h2 className="text-xl text-salvia-900">Diário de bem-estar</h2>
        <p className="mt-1 text-sm text-salvia-900/70">Registre como você está. A médica acompanha sua evolução e ajusta o tratamento.</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <form action={saveCheckin} className="space-y-4">
            <div>
              <label className="label" htmlFor="day">Data</label>
              <input id="day" name="day" type="date" defaultValue={today} max={today} className="input" />
            </div>
            {[
              ['energy', 'Energia'],
              ['sleep', 'Qualidade do sono'],
              ['mood', 'Humor'],
              ['pain', 'Dor (0 = nenhuma)'],
            ].map(([k, l]) => (
              <div key={k}>
                <label className="label flex justify-between" htmlFor={k}><span>{l}</span><span className="text-xs text-salvia-700">0–10</span></label>
                <input id={k} name={k} type="range" min={0} max={10} defaultValue={5} className="w-full accent-salvia-700" />
              </div>
            ))}
            <div className="grid grid-cols-[110px_1fr] gap-3">
              <div>
                <label className="label" htmlFor="weight">Peso (kg)</label>
                <input id="weight" name="weight" type="number" step="0.1" className="input" />
              </div>
              <div>
                <label className="label" htmlFor="note">Observação</label>
                <input id="note" name="note" className="input" placeholder="Ex.: dormi melhor" />
              </div>
            </div>
            <button className="btn-terra">Salvar registro</button>
          </form>
          <div>
            <WellbeingChart checkins={diary} />
            {diary.length > 0 && (
              <ul className="mt-4 max-h-56 divide-y divide-areia overflow-y-auto text-sm">
                {diary.slice(0, 10).map((c) => (
                  <li key={c.id} className="flex justify-between gap-4 py-2">
                    <span className="text-salvia-700">{new Date(c.day + 'T12:00').toLocaleDateString('pt-BR')}</span>
                    <span className="text-salvia-900/80">E {c.energy ?? '–'} · S {c.sleep ?? '–'} · H {c.mood ?? '–'} · D {c.pain ?? '–'}{c.weight ? ` · ${c.weight}kg` : ''}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {!needsAnamnese && (
        <p className="text-center text-sm text-salvia-900/60">
          Precisa atualizar algo? <Link href="/paciente/ficha" className="text-terra-700 underline">Editar ficha de saúde</Link>
        </p>
      )}
    </div>
  )
}
