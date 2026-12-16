import { NextRequest, NextResponse } from 'next/server'
import unis from '../../universiteler/universities.json'
import { sade, aramaParcalari, eslesir, type Bolum } from '../../maliyet/bolum'

/**
 * Maliyet hesaplayıcı için bölüm araması (yalnızca okuma, kişisel veri yok).
 *  ?sv=Bachelor&konum=londra&uni=slug          → o üniversitenin bu seviyedeki tüm bölümleri
 *  ?sv=Bachelor&konum=londra&q=psikoloji       → bu bölgedeki üniversitelerde eşleşen bölümler (en çok 25)
 *  ...&ad=Psychology                           → tek bölüm (paylaşılan bağlantıyı açmak için)
 */
type Satir = { uni: string; londra: boolean; lvl: string; ad: string; sade: string; fee: number }
const SATIRLAR: Satir[] = (unis as unknown as { universities: { slug: string; city: string; programs: { n: string; lvl?: string; fee?: number }[] }[] })
  .universities.flatMap(u => (u.programs || [])
    .filter(p => p.lvl && p.fee && p.fee > 1000)
    .map(p => ({ uni: u.slug, londra: u.city === 'Londra', lvl: p.lvl!, ad: p.n.trim(), sade: sade(p.n), fee: p.fee! })))

const SEVIYELER = new Set(['Foundation Year', 'Bachelor', 'Master'])
const ortanca = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] }

function grupla(satirlar: Satir[]): Bolum[] {
  const m = new Map<string, Satir[]>()
  for (const s of satirlar) { const g = m.get(s.ad) || []; g.push(s); m.set(s.ad, g) }
  return [...m.entries()].map(([ad, g]) => {
    const f = g.map(s => s.fee)
    return { ad, ucret: [Math.min(...f), ortanca(f), Math.max(...f)] as [number, number, number], okul: new Set(g.map(s => s.uni)).size }
  })
}

export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams
  const sv = q.get('sv') || ''
  if (!SEVIYELER.has(sv)) return NextResponse.json({ hata: 'seviye' }, { status: 400 })
  const londra = q.get('konum') !== 'diger'
  const uni = (q.get('uni') || '').slice(0, 120)
  const ad = (q.get('ad') || '').slice(0, 200)
  const arama = (q.get('q') || '').slice(0, 80)

  let satirlar = SATIRLAR.filter(s => s.lvl === sv && (uni ? s.uni === uni : s.londra === londra))
  if (ad) satirlar = satirlar.filter(s => s.ad === ad)
  else if (!uni) {
    const parcalar = aramaParcalari(arama)
    if (!parcalar.length) return NextResponse.json({ sonuc: [] })
    satirlar = satirlar.filter(s => eslesir(s.sade, parcalar))
  }

  let sonuc = grupla(satirlar)
  // Üniversite seçiliyse alfabetik, aramada en çok okulda olan bölüm önce
  sonuc = uni ? sonuc.sort((a, b) => a.ad.localeCompare(b.ad, 'en')) : sonuc.sort((a, b) => (b.okul! - a.okul!) || a.ad.length - b.ad.length).slice(0, 25)
  return NextResponse.json({ sonuc }, { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' } })
}
