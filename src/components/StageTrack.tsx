import { STAGES, type Stage } from '@/lib/types'

export function StageTrack({ stage }: { stage: Stage }) {
  const idx = STAGES.findIndex((s) => s.value === stage)
  return (
    <ol className="grid grid-cols-5 gap-1.5">
      {STAGES.map((s, i) => (
        <li key={s.value}>
          <div className={`h-1.5 rounded-full ${i <= idx ? 'bg-salvia-500' : 'bg-areia'}`} />
          <p className={`mt-2 text-[11px] leading-tight ${i === idx ? 'font-semibold text-salvia-900' : 'text-salvia-900/50'}`}>{s.label}</p>
        </li>
      ))}
    </ol>
  )
}
