import { redirect } from 'next/navigation'
import { getSessionProfile } from '@/lib/supabase/server'
import { InterviewChat } from '@/components/InterviewChat'

export const metadata = { title: 'Entrevista de saúde' }

export default async function Entrevista() {
  const { profile } = await getSessionProfile()
  if (!profile) redirect('/entrar')
  return (
    <div className="mx-auto max-w-3xl">
      <p className="eyebrow">Histórico de saúde</p>
      <h1 className="mt-2 text-3xl text-salvia-900">Entrevista de saúde</h1>
      <p className="mt-1 text-sm text-salvia-900/70">
        Converse com a assistente virtual da doutora. Suas respostas viram a sua ficha de saúde — e você pode voltar aqui sempre
        que lembrar de algo novo.
      </p>
      <div className="mt-6">
        <InterviewChat hasConsent={!!profile.ai_consent_at} />
      </div>
    </div>
  )
}
