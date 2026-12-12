'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function SignUpForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const f = new FormData(e.currentTarget)
    if (f.get('password') !== f.get('password2')) return setError('As senhas não conferem.')
    if (!f.get('consent')) return setError('É necessário aceitar a política de privacidade.')
    setLoading(true)
    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email: String(f.get('email')),
      password: String(f.get('password')),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/paciente`,
        data: { full_name: String(f.get('full_name')), phone: String(f.get('phone')), consent: true },
      },
    })
    setLoading(false)
    if (error) return setError(traduzir(error.message))
    if (data.session) router.push('/paciente')
    else setSent(true)
  }

  if (sent)
    return (
      <div className="card bg-salvia-50">
        <h2 className="text-xl text-salvia-900">Confira seu e-mail</h2>
        <p className="mt-2 text-salvia-900/80">Enviamos um link de confirmação. Depois de confirmar, você escolhe a modalidade e o melhor período para a consulta.</p>
      </div>
    )

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="full_name">Nome completo</label>
        <input id="full_name" name="full_name" required className="input" autoComplete="name" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required className="input" autoComplete="email" />
        </div>
        <div>
          <label className="label" htmlFor="phone">WhatsApp</label>
          <input id="phone" name="phone" required className="input" placeholder="(48) 99999-9999" autoComplete="tel" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="password">Senha</label>
          <input id="password" name="password" type="password" minLength={8} required className="input" autoComplete="new-password" />
        </div>
        <div>
          <label className="label" htmlFor="password2">Confirme a senha</label>
          <input id="password2" name="password2" type="password" minLength={8} required className="input" autoComplete="new-password" />
        </div>
      </div>
      <label className="flex items-start gap-3 text-sm text-salvia-900/80">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-salvia-700" />
        <span>
          Autorizo o tratamento dos meus dados pessoais e de saúde para fins de atendimento médico, conforme a{' '}
          <Link href="/privacidade" className="underline" target="_blank">política de privacidade</Link> (LGPD).
        </span>
      </label>
      {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button disabled={loading} className="btn-primary w-full py-3">{loading ? 'Criando cadastro…' : 'Continuar para o agendamento'}</button>
      <p className="text-center text-sm text-salvia-900/70">
        Já tem conta? <Link href="/entrar" className="font-medium text-terra-700">Entrar</Link>
      </p>
    </form>
  )
}

function traduzir(msg: string) {
  if (/already registered/i.test(msg)) return 'Este e-mail já está cadastrado. Tente entrar.'
  if (/password/i.test(msg)) return 'A senha precisa ter pelo menos 8 caracteres.'
  return 'Não foi possível concluir o cadastro. Tente novamente.'
}
