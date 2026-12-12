import { AuthShell } from '@/components/AuthShell'
import { SignUpForm } from '@/components/auth/SignUpForm'

export const metadata = { title: 'Cadastro de paciente' }

export default function Cadastro() {
  return (
    <AuthShell title="Cadastro de paciente" subtitle="Crie sua conta para solicitar consultas e acompanhar seu tratamento.">
      <SignUpForm />
    </AuthShell>
  )
}
