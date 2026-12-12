import { redirect } from 'next/navigation'
import { AnamneseForm } from '@/components/AnamneseForm'
import { getSessionProfile } from '@/lib/supabase/server'

export default async function Ficha() {
  const { profile } = await getSessionProfile()
  if (!profile) redirect('/entrar')
  return (
    <div className="card mx-auto max-w-3xl bg-white">
      <h1 className="text-2xl text-salvia-900">Ficha de saúde</h1>
      <p className="mb-6 mt-1 text-sm text-salvia-900/70">Mantenha seus dados atualizados antes de cada consulta.</p>
      <AnamneseForm profile={profile} />
    </div>
  )
}
