import { redirect } from 'next/navigation'
import { AppShell } from '@/components/AppShell'
import { getSessionProfile } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, profile } = await getSessionProfile()
  if (!user) redirect('/entrar?next=/admin')
  if (profile?.role !== 'admin') redirect('/paciente')
  return (
    <AppShell
      name={profile.full_name}
      badge="Painel da médica"
      links={[
        { href: '/admin', label: 'Visão geral' },
        { href: '/admin/agenda', label: 'Agenda' },
        { href: '/admin/pacientes', label: 'Pacientes' },
      ]}
    >
      {children}
    </AppShell>
  )
}
