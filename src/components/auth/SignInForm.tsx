'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

// Contas internas (ex.: equipe) entram só com o usuário: "bianca" → bianca@integrativa.local
const INTERNAL_DOMAIN = 'integrativa.local'
const toEmail = (login: string) => {
  const v = login.trim().toLowerCase()
  return v.includes('@') ? v : `${v}@${INTERNAL_DOMAIN}`
}

export function SignInForm() {
  const router = useRouter()
  const params = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setLoading(true)
    setMsg(null)
    const { error } = await createClient().auth.signInWithPassword({
      email: toEmail(String(f.get('email'))),
      password: String(f.get('password')),
    })
    setLoading(false)
    if (error) return setMsg({ ok: false, text: 'Usuário/e-mail ou senha incorretos, ou e-mail ainda não confirmado.' })
    const next = params.get('next')
    router.push(next && next.startsWith('/') ? next : '/painel')
    router.refresh()
  }

  async function resetPassword(email: string) {
    if (!email || !email.includes('@')) return setMsg({ ok: false, text: 'Digite seu e-mail acima para receber o link. Contas de usuário interno trocam a senha com o administrador.' })
    await createClient().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/paciente/senha`,
    })
    setMsg({ ok: true, text: 'Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.' })
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="email">E-mail ou usuário</label>
        <input id="email" name="email" type="text" required className="input" autoComplete="username" autoCapitalize="none" />
      </div>
      <div>
        <label className="label" htmlFor="password">Senha</label>
        <input id="password" name="password" type="password" required className="input" autoComplete="current-password" />
      </div>
      {msg && <p className={`rounded-xl px-3 py-2 text-sm ${msg.ok ? 'bg-salvia-50 text-salvia-700' : 'bg-red-50 text-red-700'}`}>{msg.text}</p>}
      <button disabled={loading} className="btn-primary w-full py-3">{loading ? 'Entrando…' : 'Entrar'}</button>
      <div className="flex justify-between text-sm">
        <button
          type="button"
          className="text-salvia-700 underline"
          onClick={(e) => resetPassword((e.currentTarget.form?.elements.namedItem('email') as HTMLInputElement).value)}
        >
          Esqueci minha senha
        </button>
        <Link href="/cadastro" className="font-medium text-terra-700">Criar conta</Link>
      </div>
    </form>
  )
}
