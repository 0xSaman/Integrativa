import type { Checkin } from '@/lib/types'

const METRICS = [
  { key: 'energy', label: 'Energia', color: '#6F8A64' },
  { key: 'sleep', label: 'Sono', color: '#3B6E8F' },
  { key: 'mood', label: 'Humor', color: '#C07A55' },
  { key: 'pain', label: 'Dor', color: '#B4413C' },
] as const

export function WellbeingChart({ checkins }: { checkins: Checkin[] }) {
  const data = [...checkins].sort((a, b) => a.day.localeCompare(b.day)).slice(-30)
  if (data.length < 2)
    return <p className="text-sm text-salvia-900/60">O gráfico aparece a partir de dois registros no diário.</p>
  const W = 600, H = 160, P = 8
  const x = (i: number) => P + (i * (W - 2 * P)) / (data.length - 1)
  const y = (v: number) => H - P - (v / 10) * (H - 2 * P)
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-40 w-full" role="img" aria-label="Evolução do bem-estar">
        {[0, 5, 10].map((v) => (
          <line key={v} x1={P} x2={W - P} y1={y(v)} y2={y(v)} stroke="#EDE5D8" strokeDasharray="4 4" />
        ))}
        {METRICS.map((m) => {
          const pts = data
            .map((c, i) => (c[m.key] == null ? null : `${x(i)},${y(c[m.key] as number)}`))
            .filter(Boolean)
            .join(' ')
          return <polyline key={m.key} points={pts} fill="none" stroke={m.color} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-salvia-900/70">
        {METRICS.map((m) => (
          <span key={m.key} className="flex items-center gap-1.5"><span className="h-2 w-4 rounded" style={{ background: m.color }} />{m.label}</span>
        ))}
        <span className="ml-auto">
          {new Date(data[0].day + 'T12:00').toLocaleDateString('pt-BR')} – {new Date(data[data.length - 1].day + 'T12:00').toLocaleDateString('pt-BR')}
        </span>
      </div>
    </div>
  )
}
