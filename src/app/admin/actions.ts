'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSessionProfile } from '@/lib/supabase/server'
import type { AppointmentStatus, Stage } from '@/lib/types'

async function requireAdmin() {
  const { supabase, profile } = await getSessionProfile()
  if (profile?.role !== 'admin') redirect('/entrar')
  return { supabase, profile }
}

// datetime-local (horário de Brasília, sem horário de verão) → ISO
const toIso = (v: FormDataEntryValue | null) => (v ? new Date(`${v}:00-03:00`).toISOString() : null)

const STAGES: Stage[] = ['novo', 'triagem', 'em_tratamento', 'acompanhamento', 'alta']
const STATUSES: AppointmentStatus[] = ['solicitada', 'confirmada', 'realizada', 'cancelada']

export async function setStage(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = String(formData.get('patient_id'))
  const stage = String(formData.get('stage')) as Stage
  if (!STAGES.includes(stage)) return
  await supabase.from('profiles').update({ stage }).eq('id', id)
  revalidatePath('/admin', 'layout')
}

export async function scheduleAppointment(formData: FormData) {
  const { supabase } = await requireAdmin()
  const id = String(formData.get('appointment_id'))
  const scheduled_at = toIso(formData.get('scheduled_at'))
  if (!scheduled_at) return
  await supabase.from('appointments').update({ scheduled_at, status: 'confirmada' }).eq('id', id)
  // ao confirmar a primeira consulta, avança o paciente para triagem
  const pid = String(formData.get('patient_id') ?? '')
  if (pid) await supabase.from('profiles').update({ stage: 'triagem' }).eq('id', pid).eq('stage', 'novo')
  revalidatePath('/admin', 'layout')
}

export async function setAppointmentStatus(formData: FormData) {
  const { supabase } = await requireAdmin()
  const status = String(formData.get('status')) as AppointmentStatus
  if (!STATUSES.includes(status)) return
  await supabase.from('appointments').update({ status }).eq('id', String(formData.get('appointment_id')))
  revalidatePath('/admin', 'layout')
}

export async function createAppointment(formData: FormData) {
  const { supabase } = await requireAdmin()
  const patient_id = String(formData.get('patient_id'))
  await supabase.from('appointments').insert({
    patient_id,
    scheduled_at: toIso(formData.get('scheduled_at')),
    modality: formData.get('modality') === 'presencial' ? 'presencial' : 'online',
    kind: formData.get('kind') === 'primeira' ? 'primeira' : 'retorno',
    status: 'confirmada',
  })
  revalidatePath('/admin', 'layout')
}

export async function addNote(formData: FormData) {
  const { supabase, profile } = await requireAdmin()
  const content = String(formData.get('content') ?? '').trim()
  if (!content) return
  await supabase.from('notes').insert({
    patient_id: String(formData.get('patient_id')),
    author_id: profile!.id,
    content: content.slice(0, 10000),
    visibility: formData.get('visibility') === 'shared' ? 'shared' : 'private',
  })
  revalidatePath('/admin', 'layout')
}

export async function deleteNote(formData: FormData) {
  const { supabase } = await requireAdmin()
  await supabase.from('notes').delete().eq('id', String(formData.get('note_id')))
  revalidatePath('/admin', 'layout')
}

export async function markHealthReviewed(formData: FormData) {
  const { supabase } = await requireAdmin()
  await supabase
    .from('health_entries')
    .update({ reviewed_at: new Date().toISOString() })
    .eq('patient_id', String(formData.get('patient_id')))
    .is('reviewed_at', null)
  revalidatePath('/admin', 'layout')
}
