import { NextRequest, NextResponse } from 'next/server'
import { epostaGecerli, hata, jsonOku, metin, sinirla, supabase, telefonGecerli } from '@/app/lib/guvenlik'

/**
 * Public lead form -> consultant portal (Supabase `leads` table).
 * Requires env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (server-only).
 */
// Website "danışmanlık konusu" -> portal ilgi_alani kodu
const ILGI_MAP: Record<string, string> = {
  'Üniversite (Lisans)': 'lisans',
  'Yüksek Lisans': 'yuksek_lisans',
  'Dil Okulu': 'dil_okulu',
  'Foundation': 'foundation',
}
const KONULAR = new Set([...Object.keys(ILGI_MAP), 'Yaz Okulu', 'Lise Staj / Kariyer', 'Burs danışmanlığı', 'Vize', 'Genel bilgi'])
const limitAsildi = sinirla(5, 60)

export async function POST(request: NextRequest) {
  const o = await jsonOku(request)
  if ('red' in o) return o.red
  const body = o.body

  // Tuzak alan: insanlar görmez, botlar doldurur. Bota başarılı gibi görünür ama kaydedilmez.
  if (body.cf_ek) return NextResponse.json({ success: true })

  const isim = metin(body.isim, 80)
  const email = metin(body.email, 120)
  const telefon = metin(body.telefon, 25)
  const program = metin(body.program, 60)
  const mesaj = metin(body.mesaj, 1600)
  if (isim === null || email === null || telefon === null || program === null || mesaj === null) return hata(400, 'Bilgilerden biri çok uzun ya da hatalı.')
  if (isim.length < 2 || (!email && !telefon)) return hata(400, 'İsim ve iletişim bilgisi gerekli.')
  if (email && !epostaGecerli(email)) return hata(400, 'E-posta adresi hatalı görünüyor.')
  if (telefon && !telefonGecerli(telefon)) return hata(400, 'Telefon numarası hatalı görünüyor.')
  if (program && !KONULAR.has(program)) return hata(400, 'Geçersiz konu.')
  if (limitAsildi(request)) return hata(429, 'Kısa sürede çok fazla talep gönderildi. Biraz sonra tekrar dene ya da WhatsApp’tan yaz.', { 'Retry-After': '600' })

  const sb = supabase()
  if (!sb) {
    console.error('Lead: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY tanımlı değil')
    return hata(500, 'Talebin şu anda alınamadı.')
  }
  const ilgi = program ? (ILGI_MAP[program] || null) : null
  // İlgi alanı eşleşmezse (Yaz Okulu, Lise Staj, Burs, Vize, Genel) notlara ekle
  const notlar = [program && !ilgi ? `Konu: ${program}` : '', mesaj].filter(Boolean).join(' · ') || null
  try {
    const res = await fetch(`${sb.url}/rest/v1/leads`, {
      method: 'POST',
      headers: { ...sb.headers, Prefer: 'return=minimal' },
      body: JSON.stringify({
        isim, email: email || null, telefon: telefon || null,
        kaynak: 'web', ilgi_alani: ilgi, notlar,
        durum: 'yeni', oncelik: 'sicak', ulke: 'Turkiye', hedef_ulke: 'UK',
        son_iletisim: new Date().toISOString(),
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) {
      // Yanıt gövdesi kişisel veri içerebilir; günlüğe yalnızca hata kodu yazılır.
      const kod = await res.json().then((j) => j?.code, () => undefined)
      console.error('Lead insert failed:', res.status, kod ?? '')
      return hata(502, 'Talebin şu anda kaydedilemedi.')
    }
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error('Lead insert error:', e instanceof Error ? e.name : 'bilinmeyen')
    return hata(503, 'Sistem şu anda yavaş yanıt veriyor.')
  }
}
