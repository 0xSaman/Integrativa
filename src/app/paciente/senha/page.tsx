import { updatePassword } from '../actions'

export default async function Senha({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams
  return (
    <form action={updatePassword} className="card mx-auto max-w-md space-y-4 bg-white">
      <h1 className="text-2xl text-salvia-900">Definir nova senha</h1>
      <div>
        <label className="label" htmlFor="password">Nova senha</label>
        <input id="password" name="password" type="password" minLength={8} required className="input" autoComplete="new-password" />
      </div>
      {erro && <p className="text-sm text-red-700">A senha precisa ter pelo menos 8 caracteres.</p>}
      <button className="btn-primary w-full">Salvar</button>
    </form>
  )
}
