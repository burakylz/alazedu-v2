// Yalnızca sunucuda kullanılır (okul JSON'larını okur)
import unis from '../universiteler/universities.json'
import dil from '../dil-okullari/languageschools.json'
import type { UniOzet, DilOzet, Seviye } from './hesap'

type Prog = { lvl?: string; fee?: number }
const ortanca = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] }

/** Her üniversite için seviyeye göre en düşük / ortanca / en yüksek yıllık ücret */
export function uniOzetleri(): UniOzet[] {
  const liste = (unis as unknown as { universities: { slug: string; name: string; city: string; programs: Prog[] }[] }).universities
  return liste.map(u => {
    const ucret: UniOzet['ucret'] = {}
    for (const lvl of ['Foundation Year', 'Bachelor', 'Master'] as Seviye[]) {
      const f = (u.programs || []).filter(p => p.lvl === lvl && p.fee && p.fee > 1000).map(p => p.fee as number)
      if (f.length) ucret[lvl] = [Math.min(...f), ortanca(f), Math.max(...f)]
    }
    return { slug: u.slug, ad: u.name, londra: u.city === 'Londra', sehir: u.city, ucret }
  }).filter(u => Object.keys(u.ucret).length > 0).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))
}

/** Dil okulları: şehir ve haftalık kurs ücreti */
export function dilOzetleri(): DilOzet[] {
  const liste = (dil as unknown as { schools: { slug: string; name: string; city: string; priceWk?: string }[] }).schools
  return liste.filter(s => Number(s.priceWk) > 0).map(s => ({ slug: s.slug, ad: s.name, sehir: s.city, haftalik: Number(s.priceWk) }))
    .sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))
}

/** Güncel sterlin/TL kuru (Avrupa Merkez Bankası verisi, günde bir yenilenir). Alınamazsa null. */
export async function sterlinKuru(): Promise<number | null> {
  try {
    const r = await fetch('https://api.frankfurter.dev/v1/latest?base=GBP&symbols=TRY', { next: { revalidate: 43200 }, signal: AbortSignal.timeout(3000) })
    if (!r.ok) return null
    const j = await r.json() as { rates?: { TRY?: number } }
    const k = j.rates?.TRY
    return typeof k === 'number' && k > 1 ? k : null
  } catch { return null }
}
