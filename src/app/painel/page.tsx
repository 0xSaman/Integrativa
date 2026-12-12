import { redirect } from 'next/navigation'
import { getSessionProfile } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function Painel() {
  const { user, profile } = await getSessionProfile()
  if (!user) redirect('/entrar')
  redirect(profile?.role === 'admin' ? '/admin' : '/paciente')
}
