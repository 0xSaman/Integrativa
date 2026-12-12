import Link from 'next/link'
import { Search } from 'lucide-react'
import { getSessionProfile } from '@/lib/supabase/server'
import { INTERESTS, STAGES, type Profile } from '@/lib/types'
import { age, fmtDate } from '@/lib/format'

export default async function Pacientes({ searchParams }: { searchParams: Promise<{ q?: string; etapa?: string }> }) {
  const { q, etapa } = await searchParams
  const { supabase } = await getSessionProfile()
  let query = supabase
    .from('profiles')
    .select('id, full_name, email, phone, city, birth_date, stage, interests, created_at')
    .eq('role', 'patient')
    .order('created_at', { ascending: false })
  if (etapa && STAGES.some((s) => s.value === etapa)) query = query.eq('stage', etapa)
  if (q) {
    const term = q.replace(/[%,()]/g, ' ').trim()
    query = query.or(`full_name.ilike.%${term}%,email.ilike.%${term}%,phone.ilike.%${term}%`)
  }
  const { data } = await query
  const patients = (data ?? []) as Profile[]
  const interestLabel = (v: string) => INTERESTS.find((i) => i.value === v)?.label ?? v

  return (
    <div className="space-y-6">
      <h1 className="text-3xl text-salvia-900">Pacientes</h1>
      <form className="flex flex-wrap gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-salvia-500" />
          <input name="q" defaultValue={q} placeholder="Buscar por nome, e-mail ou telefone" className="input pl-9" />
        </div>
        <select name="etapa" defaultValue={etapa ?? ''} className="input w-auto">
          <option value="">Todas as etapas</option>
          {STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <button className="btn-primary">Filtrar</button>
      </form>

      <div className="card overflow-x-auto bg-white p-0">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-areia text-xs uppercase tracking-wide text-salvia-700">
            <tr>
              <th className="px-5 py-3">Paciente</th>
              <th className="px-5 py-3">Contato</th>
              <th className="px-5 py-3">Interesses</th>
              <th className="px-5 py-3">Etapa</th>
              <th className="px-5 py-3">Cadastro</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-areia">
            {patients.map((p) => {
              const st = STAGES.find((s) => s.value === p.stage)!
              const a = age(p.birth_date)
              return (
                <tr key={p.id} className="hover:bg-creme/60">
                  <td className="px-5 py-3">
                    <Link href={`/admin/pacientes/${p.id}`} className="font-medium text-salvia-900 hover:underline">{p.full_name || 'Sem nome'}</Link>
                    <p className="text-xs text-salvia-900/60">{[a ? `${a} anos` : null, p.city].filter(Boolean).join(' · ')}</p>
                  </td>
                  <td className="px-5 py-3 text-salvia-900/80">
                    <p>{p.phone}</p>
                    <p className="text-xs text-salvia-900/60">{p.email}</p>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex max-w-xs flex-wrap gap-1">
                      {(p.interests ?? []).map((i) => <span key={i} className="chip bg-areia text-salvia-900">{interestLabel(i)}</span>)}
                    </div>
                  </td>
                  <td className="px-5 py-3"><span className={`chip ${st.color}`}>{st.label}</span></td>
                  <td className="px-5 py-3 text-salvia-900/70">{fmtDate(p.created_at)}</td>
                </tr>
              )
            })}
            {patients.length === 0 && (
              <tr><td colSpan={5} className="px-5 py-10 text-center text-salvia-900/60">Nenhum paciente encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
