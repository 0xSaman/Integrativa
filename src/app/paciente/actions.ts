'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

async function requireUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/entrar')
  return { supabase, user }
}

const txt = (f: FormData, k: string) => {
  const v = String(f.get(k) ?? '').trim()
  return v ? v.slice(0, 4000) : null
}
const num = (f: FormData, k: string) => {
  const v = f.get(k)
  if (v === null || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

export async function saveAnamnese(formData: FormData) {
  const { supabase, user } = await requireUser()
  await supabase
    .from('profiles')
    .update({
      full_name: txt(formData, 'full_name') ?? undefined,
      phone: txt(formData, 'phone'),
      birth_date: txt(formData, 'birth_date'),
      city: txt(formData, 'city'),
      main_complaint: txt(formData, 'main_complaint'),
      health_history: txt(formData, 'health_history'),
      medications: txt(formData, 'medications'),
      allergies: txt(formData, 'allergies'),
      goals: txt(formData, 'goals'),
      interests: formData.getAll('interests').map(String),
    })
    .eq('id', user.id)
  revalidatePath('/paciente')
  redirect('/paciente?ok=ficha')
}

export async function requestAppointment(formData: FormData) {
  const { supabase, user } = await requireUser()
  const { count } = await supabase
    .from('appointments')
    .select('id', { count: 'exact', head: true })
    .eq('patient_id', user.id)
    .neq('status', 'cancelada')
  await supabase.from('appointments').insert({
    patient_id: user.id,
    modality: formData.get('modality') === 'presencial' ? 'presencial' : 'online',
    kind: count && count > 0 ? 'retorno' : 'primeira',
    preferred_period: txt(formData, 'preferred_period'),
    patient_message: txt(formData, 'patient_message'),
  })
  revalidatePath('/paciente')
  redirect('/paciente?ok=consulta')
}

export async function saveCheckin(formData: FormData) {
  const { supabase, user } = await requireUser()
  await supabase.from('checkins').upsert(
    {
      patient_id: user.id,
      day: txt(formData, 'day') ?? new Date().toISOString().slice(0, 10),
      energy: num(formData, 'energy'),
      sleep: num(formData, 'sleep'),
      pain: num(formData, 'pain'),
      mood: num(formData, 'mood'),
      weight: num(formData, 'weight'),
      note: txt(formData, 'note'),
    },
    { onConflict: 'patient_id,day' },
  )
  revalidatePath('/paciente')
  redirect('/paciente?ok=diario#diario')
}

export async function updatePassword(formData: FormData) {
  const { supabase } = await requireUser()
  const pw = String(formData.get('password') ?? '')
  if (pw.length < 8) redirect('/paciente/senha?erro=1')
  await supabase.auth.updateUser({ password: pw })
  redirect('/paciente?ok=senha')
}
