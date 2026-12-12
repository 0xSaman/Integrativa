import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { INTERESTS, type Profile } from '@/lib/types'
import { HEALTH_FIELDS } from '@/lib/health'
import { saveAnamnese } from '@/app/paciente/actions'

export function AnamneseForm({ profile, compact = false }: { profile: Profile; compact?: boolean }) {
  const r = profile.health_record ?? {}
  const fields = compact ? HEALTH_FIELDS.filter((f) => ['queixa_principal', 'medicamentos', 'alergias', 'objetivos'].includes(f.key)) : HEALTH_FIELDS
  return (
    <form action={saveAnamnese} className="space-y-5">
      <Link href="/paciente/entrevista" className="flex items-center gap-3 rounded-xl border border-terra-300 bg-terra-300/10 p-4 text-sm text-salvia-900 hover:bg-terra-300/20">
        <Sparkles className="h-5 w-5 shrink-0 text-terra-500" />
        <span><strong>Prefere conversar?</strong> Faça a entrevista de saúde com a assistente virtual — ela preenche esta ficha para você.</span>
      </Link>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="full_name">Nome completo</label>
          <input id="full_name" name="full_name" defaultValue={profile.full_name} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="phone">WhatsApp</label>
          <input id="phone" name="phone" defaultValue={profile.phone ?? ''} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="birth_date">Data de nascimento</label>
          <input id="birth_date" name="birth_date" type="date" defaultValue={profile.birth_date ?? ''} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="city">Cidade / UF</label>
          <input id="city" name="city" defaultValue={profile.city ?? ''} className="input" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.key === 'queixa_principal' || f.key === 'inicio_evolucao' ? 'sm:col-span-2' : ''}>
            <label className="label" htmlFor={f.key}>{f.label}</label>
            <textarea
              id={f.key}
              name={`hr_${f.key}`}
              rows={f.key === 'queixa_principal' ? 3 : 2}
              defaultValue={r[f.key] ?? ''}
              placeholder={'hint' in f ? f.hint : ''}
              required={f.key === 'queixa_principal'}
              className="input"
            />
          </div>
        ))}
      </div>
      <fieldset>
        <legend className="label">Áreas de interesse</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <label key={i.value} className="flex cursor-pointer items-center gap-2 rounded-full border border-areia bg-white px-3 py-1.5 text-sm has-[:checked]:border-salvia-500 has-[:checked]:bg-salvia-50">
              <input type="checkbox" name="interests" value={i.value} defaultChecked={profile.interests?.includes(i.value)} className="accent-salvia-700" />
              {i.label}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="text-xs text-salvia-900/60">Confidencial: visto apenas por você e pela médica. Cada alteração fica registrada no seu histórico de saúde.</p>
      <button className="btn-primary px-6 py-3">Salvar ficha</button>
    </form>
  )
}
