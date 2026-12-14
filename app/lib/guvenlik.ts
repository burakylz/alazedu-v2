import { NextRequest, NextResponse } from 'next/server'

export const hata = (status: number, error: string, headers?: Record<string, string>) => NextResponse.json({ error }, { status, headers })

// Sayaç sunucunun belleğinde durur: Vercel'de her sunucu örneği kendi sayısını tutar.
export function sinirla(ipLimit: number, toplamLimit: number, pencereMs = 10 * 60 * 1000) {
  const kayitlar = new Map<string, number[]>()
  let toplam: number[] = []
  return (request: NextRequest) => {
    const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'bilinmiyor'
    const sinir = Date.now() - pencereMs
    toplam = toplam.filter((t) => t > sinir)
    if (kayitlar.size > 5000) for (const [k, v] of kayitlar) if (v[v.length - 1] <= sinir) kayitlar.delete(k)
    const son = (kayitlar.get(ip) || []).filter((t) => t > sinir)
    if (son.length >= ipLimit || toplam.length >= toplamLimit) return true
    son.push(Date.now()); toplam.push(Date.now()); kayitlar.set(ip, son)
    return false
  }
}

function ayniSite(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (!origin) return request.headers.get('sec-fetch-site') !== 'cross-site'
  try { return new URL(origin).host === request.headers.get('host') } catch { return false }
}

// Gövdeyi sınıra kadar okur; aşarsa null döner.
async function govdeOku(request: NextRequest, max: number) {
  if (Number(request.headers.get('content-length') || 0) > max) return null
  const reader = request.body?.getReader()
  if (!reader) return ''
  const parca: Uint8Array[] = []
  let boyut = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    boyut += value.byteLength
    if (boyut > max) { reader.cancel().catch(() => {}); return null }
    parca.push(value)
  }
  return Buffer.concat(parca).toString('utf8')
}

// Aynı siteden gelen, küçük ve geçerli bir JSON nesnesi değilse hata yanıtı döner.
export async function jsonOku(request: NextRequest, max = 16 * 1024): Promise<{ body: Record<string, unknown> } | { red: NextResponse }> {
  if (!ayniSite(request)) return { red: hata(403, 'İstek kabul edilmedi.') }
  if (!/^application\/json\b/i.test(request.headers.get('content-type') || '')) return { red: hata(415, 'Geçersiz istek.') }
  try {
    const ham = await govdeOku(request, max)
    if (ham === null) return { red: hata(413, 'Mesajın çok uzun. Kısaltıp tekrar dene.') }
    const j = JSON.parse(ham)
    if (!j || typeof j !== 'object' || Array.isArray(j)) return { red: hata(400, 'Geçersiz istek.') }
    return { body: j }
  } catch { return { red: hata(400, 'Geçersiz istek.') } }
}

// Yalnızca metin kabul eder, kontrol karakterlerini temizler. Geçersizse null.
export function metin(v: unknown, max: number): string | null {
  if (v === undefined || v === null) return ''
  if (typeof v !== 'string') return null
  const s = v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim()
  return s.length > max ? null : s
}

export const epostaGecerli = (s: string) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>".]{2,}$/.test(s)
export function telefonGecerli(s: string) {
  const rakam = s.replace(/\D/g, '').length
  return /^[+\d\s().\-/]+$/.test(s) && rakam >= 7 && rakam <= 15
}

export function supabase() {
  let url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  // URL normalize: başında https:// yoksa ekle, sonundaki / temizle
  url = url.trim().replace(/\/+$/, '')
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url
  return { url, headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` } }
}
