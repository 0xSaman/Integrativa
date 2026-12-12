import { Flower2, Hourglass, Leaf, Sprout } from 'lucide-react'
import type { Pillar } from '@/lib/site'

export function PillarIcon({ name, className }: { name: Pillar['icon']; className?: string }) {
  const Map = { leaf: Leaf, sprout: Sprout, flower: Flower2, hourglass: Hourglass }[name]
  return <Map className={className} strokeWidth={1.5} />
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function BotanicalArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 480" className={className} aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#DFE7DA" />
          <stop offset="1" stopColor="#EDE5D8" />
        </linearGradient>
      </defs>
      <path d="M200 20c110 0 180 80 180 200v240H20V220C20 100 90 20 200 20Z" fill="url(#g1)" />
      <g fill="none" stroke="#4A6141" strokeWidth="2" strokeLinecap="round">
        <path d="M200 460C198 360 205 260 230 150" />
        <path d="M212 330c-40-10-70-40-80-85 45 5 75 35 80 85Z" fill="#A9BCA0" fillOpacity=".55" />
        <path d="M218 270c35-15 55-50 55-90-40 12-58 48-55 90Z" fill="#6F8A64" fillOpacity=".45" />
        <path d="M206 400c-50 0-85-25-100-65 45-3 85 20 100 65Z" fill="#A9BCA0" fillOpacity=".45" />
        <path d="M224 200c-30-25-38-65-28-100 30 25 38 62 28 100Z" fill="#6F8A64" fillOpacity=".35" />
        <path d="M209 360c40-5 70-30 80-70-40 2-70 28-80 70Z" fill="#E2B49A" fillOpacity=".5" />
      </g>
      <circle cx="300" cy="110" r="34" fill="#E2B49A" fillOpacity=".55" />
    </svg>
  )
}
