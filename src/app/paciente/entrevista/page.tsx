import { redirect } from 'next/navigation'
import { getSessionProfile } from '@/lib/supabase/server'
import { InterviewChat } from '@/components/InterviewChat'
import { aiConfig } from '@/lib/ai/llm'

export const metadata = { title: 'Conte-me sobre Você' }

export default async function Entrevista() {
  const { profile } = await getSessionProfile()
  if (!profile) redirect('/entrar')
  return (
    <div className="mx-auto max-w-3xl">
      <p className="eyebrow">Histórico de saúde</p>
      <h1 className="mt-2 text-3xl text-salvia-900">Conte-me sobre Você</h1>
      <p className="mt-1 text-sm text-salvia-900/70">
        Uma conversa com a assistente da doutora, especialista em entender a sua história de saúde. O que você contar vira a sua
        ficha — e você pode voltar aqui sempre que lembrar de algo novo.
      </p>
      {aiConfig().testMode && (
        <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <strong>Ambiente de testes:</strong> esta conversa usa um modelo de IA gratuito. Use apenas dados fictícios — não
          informe dados reais de saúde.
        </p>
      )}
      <div className="mt-6">
        <InterviewChat hasConsent={!!profile.ai_consent_at} />
      </div>
    </div>
  )
}
