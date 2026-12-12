import { Suspense } from 'react'
import { AuthShell } from '@/components/AuthShell'
import { SignInForm } from '@/components/auth/SignInForm'

export const metadata = { title: 'Entrar' }

export default function Entrar() {
  return (
    <AuthShell title="Bem-vinda(o) de volta" subtitle="Acesse sua área de paciente.">
      <Suspense>
        <SignInForm />
      </Suspense>
    </AuthShell>
  )
}
