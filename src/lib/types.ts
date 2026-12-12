export type Role = 'patient' | 'admin'

export type Stage = 'novo' | 'triagem' | 'em_tratamento' | 'acompanhamento' | 'alta'

export const STAGES: { value: Stage; label: string; color: string }[] = [
  { value: 'novo', label: 'Novo cadastro', color: 'bg-terra-300/40 text-terra-700' },
  { value: 'triagem', label: 'Triagem / 1ª consulta', color: 'bg-amber-100 text-amber-800' },
  { value: 'em_tratamento', label: 'Em tratamento', color: 'bg-salvia-100 text-salvia-700' },
  { value: 'acompanhamento', label: 'Acompanhamento', color: 'bg-sky-100 text-sky-800' },
  { value: 'alta', label: 'Alta', color: 'bg-stone-200 text-stone-700' },
]

export type AppointmentStatus = 'solicitada' | 'confirmada' | 'realizada' | 'cancelada'

export const APPOINTMENT_STATUS: Record<AppointmentStatus, { label: string; color: string }> = {
  solicitada: { label: 'Solicitada', color: 'bg-amber-100 text-amber-800' },
  confirmada: { label: 'Confirmada', color: 'bg-salvia-100 text-salvia-700' },
  realizada: { label: 'Realizada', color: 'bg-stone-200 text-stone-700' },
  cancelada: { label: 'Cancelada', color: 'bg-red-100 text-red-700' },
}

export const INTERESTS = [
  { value: 'integrativa', label: 'Medicina Integrativa' },
  { value: 'fitoterapia', label: 'Fitoterapia' },
  { value: 'cannabis', label: 'Cannabis medicinal / CBD' },
  { value: 'jejum', label: 'Jejum e nutrição' },
  { value: 'longevidade', label: 'Saúde e longevidade' },
  { value: 'sono', label: 'Sono e estresse' },
  { value: 'dor', label: 'Dor crônica' },
]

export type Profile = {
  id: string
  role: Role
  full_name: string
  email: string | null
  phone: string | null
  birth_date: string | null
  city: string | null
  main_complaint: string | null
  health_history: string | null
  medications: string | null
  allergies: string | null
  goals: string | null
  interests: string[] | null
  stage: Stage
  consent_lgpd_at: string | null
  health_record: import('./health').HealthRecord | null
  ai_consent_at: string | null
  interview_completed_at: string | null
  created_at: string
}

export type InterviewMessage = {
  id: string
  patient_id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

export type HealthEntry = {
  id: string
  patient_id: string
  source: 'ia' | 'paciente' | 'medica'
  summary: string
  changes: Record<string, string>
  flag: boolean
  reviewed_at: string | null
  created_at: string
  profiles?: { full_name: string } | null
}

export type Appointment = {
  id: string
  patient_id: string
  scheduled_at: string | null
  preferred_period: string | null
  modality: 'presencial' | 'online'
  kind: 'primeira' | 'retorno'
  status: AppointmentStatus
  patient_message: string | null
  created_at: string
  profiles?: Pick<Profile, 'full_name' | 'phone'> | null
}

export type Note = {
  id: string
  patient_id: string
  content: string
  visibility: 'private' | 'shared'
  created_at: string
}

export type Checkin = {
  id: string
  patient_id: string
  day: string
  energy: number | null
  sleep: number | null
  pain: number | null
  mood: number | null
  weight: number | null
  note: string | null
}
