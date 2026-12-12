import { INTERESTS, type Profile } from '@/lib/types'
import { saveAnamnese } from '@/app/paciente/actions'

export function AnamneseForm({ profile }: { profile: Profile }) {
  return (
    <form action={saveAnamnese} className="space-y-5">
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
      <div>
        <label className="label" htmlFor="main_complaint">O que motivou você a buscar atendimento?</label>
        <textarea id="main_complaint" name="main_complaint" rows={3} required defaultValue={profile.main_complaint ?? ''} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="health_history">Histórico de saúde (doenças, cirurgias, histórico familiar)</label>
        <textarea id="health_history" name="health_history" rows={3} defaultValue={profile.health_history ?? ''} className="input" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="medications">Medicamentos, fitoterápicos e suplementos em uso</label>
          <textarea id="medications" name="medications" rows={3} defaultValue={profile.medications ?? ''} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="allergies">Alergias</label>
          <textarea id="allergies" name="allergies" rows={3} defaultValue={profile.allergies ?? ''} className="input" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="goals">Quais são seus objetivos com o tratamento?</label>
        <textarea id="goals" name="goals" rows={2} defaultValue={profile.goals ?? ''} className="input" />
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
      <p className="text-xs text-salvia-900/60">Essas informações são confidenciais e vistas apenas por você e pela médica.</p>
      <button className="btn-primary px-6 py-3">Salvar ficha</button>
    </form>
  )
}
