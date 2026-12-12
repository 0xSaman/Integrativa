// Campos da ficha de saúde (histórico estruturado). A IA e o paciente preenchem; a médica acompanha.
export const HEALTH_FIELDS = [
  { key: 'queixa_principal', label: 'Queixa principal', hint: 'O que motivou a busca por atendimento' },
  { key: 'inicio_evolucao', label: 'Início e evolução', hint: 'Quando começou, como evoluiu, o que piora ou melhora' },
  { key: 'sintomas', label: 'Outros sintomas' },
  { key: 'historico_doencas', label: 'Doenças e diagnósticos' },
  { key: 'cirurgias_internacoes', label: 'Cirurgias e internações' },
  { key: 'historico_familiar', label: 'Histórico familiar' },
  { key: 'medicamentos', label: 'Medicamentos em uso', hint: 'Nome, dose e horário, se souber' },
  { key: 'suplementos_fitoterapicos', label: 'Suplementos e fitoterápicos' },
  { key: 'alergias', label: 'Alergias e intolerâncias' },
  { key: 'sono', label: 'Sono' },
  { key: 'energia', label: 'Energia ao longo do dia' },
  { key: 'alimentacao', label: 'Alimentação' },
  { key: 'intestino_digestao', label: 'Intestino e digestão' },
  { key: 'atividade_fisica', label: 'Atividade física' },
  { key: 'emocional_estresse', label: 'Emocional e estresse' },
  { key: 'rotina_relacoes', label: 'Rotina, trabalho e relações', hint: 'Dia a dia, trabalho, família, vida social, propósito' },
  { key: 'habitos', label: 'Hábitos', hint: 'Álcool, tabaco, outras substâncias' },
  { key: 'saude_mulher', label: 'Saúde da mulher', hint: 'Ciclo, gestação, amamentação, menopausa (se aplicável)' },
  { key: 'exames_recentes', label: 'Exames recentes' },
  { key: 'experiencia_cannabis', label: 'Experiência com cannabis / CBD' },
  { key: 'experiencia_jejum', label: 'Experiência com jejum' },
  { key: 'objetivos', label: 'Objetivos com o tratamento' },
  { key: 'observacoes', label: 'Outras observações' },
] as const

export type HealthKey = (typeof HEALTH_FIELDS)[number]['key']
export type HealthRecord = Partial<Record<HealthKey, string>>

export const HEALTH_KEYS = HEALTH_FIELDS.map((f) => f.key) as HealthKey[]
const EXTRA_LABELS: Record<string, string> = {
  resumo: 'Resumo para a médica',
  pontos_de_atencao: 'Pontos para a médica avaliar',
  perguntas_em_aberto: 'Perguntas em aberto',
}
export const labelOf = (k: string) => HEALTH_FIELDS.find((f) => f.key === k)?.label ?? EXTRA_LABELS[k] ?? k

/** Campos legados do perfil espelhados a partir da ficha (usados em listagens) */
export function legacyMirror(r: HealthRecord) {
  return {
    main_complaint: r.queixa_principal ?? null,
    medications: r.medicamentos ?? null,
    allergies: r.alergias ?? null,
    goals: r.objetivos ?? null,
    health_history: [r.historico_doencas, r.cirurgias_internacoes, r.historico_familiar].filter(Boolean).join('\n') || null,
  }
}

/** Retorna só os campos que mudaram */
export function diffRecord(before: HealthRecord, after: HealthRecord): HealthRecord {
  const out: HealthRecord = {}
  for (const k of HEALTH_KEYS) {
    const a = (before[k] ?? '').trim()
    const b = (after[k] ?? '').trim()
    if (a !== b) out[k] = b
  }
  return out
}

export function cleanRecord(input: Record<string, unknown>): HealthRecord {
  const out: HealthRecord = {}
  for (const k of HEALTH_KEYS) {
    const v = input[k]
    if (typeof v === 'string') out[k] = v.trim().slice(0, 4000)
  }
  return out
}
