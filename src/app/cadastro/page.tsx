import { AuthShell } from '@/components/AuthShell'
import { SignUpForm } from '@/components/auth/SignUpForm'

export const metadata = { title: 'Agendar consulta' }

export default function Cadastro() {
  return (
    <AuthShell title="Agendar consulta" subtitle="Crie seu cadastro para solicitar o horário. Após a confirmação da consulta, sua área de acompanhamento é liberada.">
      <SignUpForm />
    </AuthShell>
  )
}
