export const fmtDateTime = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })
    : 'A definir'

export const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : '—'

export function age(birth: string | null) {
  if (!birth) return null
  const d = new Date(birth)
  const diff = Date.now() - d.getTime()
  return Math.floor(diff / (365.25 * 24 * 3600 * 1000))
}

export const waLink = (phone: string | null) => {
  if (!phone) return null
  let digits = phone.replace(/\D/g, '')
  if (digits.length <= 11) digits = '55' + digits
  return `https://wa.me/${digits}`
}

/** Primeiro nome ignorando títulos (Dr., Dra., Sr., Sra.) */
export function firstNameOf(full: string | null | undefined, fallback = '') {
  const parts = (full ?? '').trim().split(/\s+/).filter((p) => !/^(dr|dra|sr|sra|prof|profa)\.?$/i.test(p))
  return parts[0] || fallback
}
