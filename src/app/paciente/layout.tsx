import { redirect } from 'next/navigation'
import { AppShell } from '@/components/AppShell'
import { getSessionProfile } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function PacienteLayout({ children }: { children: React.ReactNode }) {
  const { user, profile } = await getSessionProfile()
  if (!user) redirect('/entrar')
  return (
    <AppShell
      name={profile?.full_name || user.email || ''}
      badge="Área do paciente"
      links={[
        { href: '/paciente', label: 'Minha jornada' },
        { href: '/paciente/entrevista', label: 'Conte-me sobre Você' },
        { href: '/paciente/ficha', label: 'Ficha de saúde' },
        ...(profile?.role === 'admin' ? [{ href: '/admin', label: 'Painel da médica' }] : []),
      ]}
    >
      {children}
    </AppShell>
  )
}
