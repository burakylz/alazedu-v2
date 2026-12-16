/* Maliyet hesabı: hem sayfadaki hesaplayıcı hem ana sayfadaki örnekler bunu kullanır.
   Varsayımlar (Aralık 2026). Değişince yalnızca burayı güncelle.
   Öğrenci vizesi, sağlık ek ücreti (IHS) ve aylık yaşam gideri: GOV.UK Student visa rakamları.
   Ziyaretçi / kısa dönem vize ücretleri, depozito, konaklama ve harcama rakamları ortalama tahmindir. */
import type { Bolum } from './bolum'

export const OGRENCI_VIZESI = 558
export const IHS_YILLIK = 776
export const YASAM_AYLIK = { londra: 1570, diger: 1203 } // UKVI: konaklama dahil
export const VIZE_FON_AY = 9 // vize için en fazla 9 aylık yaşam parası gösterilir
const ZIYARETCI_VIZESI = 135 // 6 aya kadar kurs
const KISA_DONEM_VIZESI = 230 // 6–11 ay İngilizce kursu
const UCAK = 350 // gidiş-dönüş, ortalama
const DEPOZITO = 3000 // kabul sonrası, okula göre £2.000–£5.000
const DIL_KAYIT = 100
const DIL_YERLESTIRME = 70
const TRANSFER = 120
const KONAKLAMA_HAFTALIK = { aile: { londra: 260, diger: 200 }, yurt: { londra: 380, diger: 280 } }
const HARCAMA_HAFTALIK = { londra: 120, diger: 90 } // ulaşım, yemek, telefon, cep harçlığı
export const YASAM_TARZI = { ekonomik: 0.85, orta: 1, rahat: 1.25 } as const

export type Seviye = 'Foundation Year' | 'Bachelor' | 'Master'
export type Konum = 'londra' | 'diger'
export type Tarz = keyof typeof YASAM_TARZI
export type UniOzet = { slug: string; ad: string; londra: boolean; sehir: string; ucret: Partial<Record<Seviye, [number, number, number]>> }
export type DilOzet = { slug: string; ad: string; sehir: string; haftalik: number }
export type Kalem = { ad: string; tutar: number; not?: string }
export type Adim = { ne: string; zaman: string; tutar: number; not?: string }
export type Sonuc = { kalemler: Kalem[]; toplam: number; aralik: [number, number]; tum: number | null; ozet: string; takvim: Adim[]; vizeFonu: number | null }

export const SEVIYE: [Seviye, string][] = [['Foundation Year', 'Foundation'], ['Bachelor', 'Lisans'], ['Master', 'Yüksek lisans']]
export const seviyeAdi = (s: Seviye) => SEVIYE.find(x => x[0] === s)![1]
export const sterlin = (n: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(n >= 5000 ? Math.round(n / 10) * 10 : Math.round(n))
export const lira = (n: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(Math.round(n / 1000) * 1000)
const ortanca = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] ?? 0 }

export type UniGirdi = { seviye: Seviye; konum: Konum; uniSlug: string; yil: number; tarz: Tarz; bolum?: Bolum | null }
export const uygunUniler = (unis: UniOzet[], seviye: Seviye, konum: Konum) => unis.filter(u => u.londra === (konum === 'londra') && u.ucret[seviye])

/** Sağlık ek ücreti vizenin tüm süresi için ödenir: kurs + vizenin fazladan verdiği süre
    (12 ay ve üzeri kurslarda 4 ay, 6–12 ay arası kurslarda 2 ay). Her tam yıl £776,
    artan süre 6 aya kadarsa £388, daha uzunsa £776. Örnek: 3 yıllık lisans = 3 yıl 4 ay = £2.716 */
export function ihsHesapla(kursAy: number) {
  const ay = kursAy + (kursAy >= 12 ? 4 : kursAy > 6 ? 2 : 0)
  const kalan = ay % 12
  return Math.floor(ay / 12) * IHS_YILLIK + (kalan === 0 ? 0 : kalan <= 6 ? IHS_YILLIK / 2 : IHS_YILLIK)
}
const vizeSuresi = (kursAy: number) => { const ay = kursAy + (kursAy >= 12 ? 4 : kursAy > 6 ? 2 : 0); const y = Math.floor(ay / 12), a = ay % 12; return [y ? `${y} yıl` : '', a ? `${a} ay` : ''].filter(Boolean).join(' ') }

export function uniHesapla(unis: UniOzet[], g: UniGirdi): Sonuc {
  const uygun = uygunUniler(unis, g.seviye, g.konum)
  const uni = uygun.find(u => u.slug === g.uniSlug) || null
  const sure = g.seviye === 'Bachelor' ? g.yil : 1
  let alt = 0, orta = 0, ust = 0
  const bolum = g.bolum || null
  if (bolum) [alt, orta, ust] = bolum.ucret
  else if (uni) [alt, orta, ust] = uni.ucret[g.seviye]!
  else if (uygun.length) { const o = uygun.map(u => u.ucret[g.seviye]![1]); alt = Math.min(...o); orta = ortanca(o); ust = Math.max(...o) }
  // Yüksek lisans 12 ay sürer; foundation ve lisansta yaz tatili hariç ~9 ay
  const ay = g.seviye === 'Master' ? 12 : 9
  const aylik = YASAM_AYLIK[g.konum] * YASAM_TARZI[g.tarz]
  const yasam = aylik * ay
  // Kurs süresi: foundation ~9 ay, yüksek lisans 12 ay, lisans yıl sayısı kadar
  const kursAy = g.seviye === 'Foundation Year' ? 9 : g.seviye === 'Master' ? 12 : sure * 12
  const ihs = ihsHesapla(kursAy)
  const aralikMetni = `${sterlin(alt)} – ${sterlin(ust)}`
  const ucretNotu = () => {
    if (bolum && uni) return alt === ust ? `${bolum.ad} bölümünün ücreti` : `${bolum.ad}: programa göre ${aralikMetni}`
    if (bolum) return bolum.okul! > 1 ? `${bolum.ad}: ${bolum.okul} üniversitede ${aralikMetni}; ortadaki tutar alındı` : `${bolum.ad}: 1 üniversitede`
    return uni ? `Bölüme göre ${aralikMetni}` : `Üniversiteye göre ${aralikMetni}`
  }
  const kalemler: Kalem[] = [
    { ad: 'Okul ücreti (yıllık)', tutar: orta, not: ucretNotu() },
    { ad: `Konaklama ve yaşam (${ay} ay)`, tutar: yasam, not: `Ayda yaklaşık ${sterlin(aylik)}` },
    { ad: 'Öğrenci vizesi', tutar: OGRENCI_VIZESI, not: 'Bir kez ödenir' },
    { ad: 'Sağlık ek ücreti (IHS)', tutar: ihs, not: `Vize süresinin tamamı (${vizeSuresi(kursAy)}) için başvuruda birlikte ödenir` },
    { ad: 'Uçak (gidiş-dönüş)', tutar: UCAK },
  ]
  const toplam = kalemler.reduce((s, k) => s + k.tutar, 0)
  const depozito = Math.min(DEPOZITO, orta)
  return {
    kalemler, toplam,
    aralik: [toplam - (orta - alt), toplam + (ust - orta)],
    tum: sure > 1 ? (orta + yasam + UCAK) * sure + OGRENCI_VIZESI + ihs : null,
    ozet: `${seviyeAdi(g.seviye)}${bolum ? ` (${bolum.ad})` : ''}, ${uni ? uni.ad : g.konum === 'londra' ? 'Londra' : 'Londra dışı'}${sure > 1 ? `, ${sure} yıl` : ''}`,
    vizeFonu: Math.max(0, orta - depozito) + YASAM_AYLIK[g.konum] * VIZE_FON_AY,
    takvim: [
      { ne: 'Depozito', zaman: 'Kabul geldikten sonra', tutar: depozito, not: 'Okula göre £2.000–£5.000; okul ücretinden düşülür' },
      { ne: 'Vize ve sağlık ücreti', zaman: 'Vize başvurusunda', tutar: OGRENCI_VIZESI + ihs },
      { ne: 'Kalan okul ücreti', zaman: 'Okula başlarken', tutar: Math.max(0, orta - depozito), not: 'Çoğu üniversite 2–3 taksit imkânı sunar' },
      { ne: 'Yaşam gideri', zaman: 'Her ay', tutar: aylik, not: 'Kira, yemek, ulaşım, telefon' },
    ],
  }
}

export type DilGirdi = { sehir: string; okulSlug: string; hafta: number; konak: 'aile' | 'yurt' }
export function dilHesapla(diller: DilOzet[], g: DilGirdi): Sonuc {
  const sehirOkullari = diller.filter(d => d.sehir === g.sehir)
  const okul = sehirOkullari.find(d => d.slug === g.okulSlug) || null
  const haftalik = okul ? okul.haftalik : ortanca(sehirOkullari.map(d => d.haftalik))
  const yer: Konum = g.sehir === 'Londra' ? 'londra' : 'diger'
  const kurs = haftalik * g.hafta
  const konaklama = KONAKLAMA_HAFTALIK[g.konak][yer] * g.hafta + DIL_YERLESTIRME
  const harcamaHafta = HARCAMA_HAFTALIK[yer] + (g.konak === 'yurt' ? 40 : 0)
  const kisa = g.hafta <= 26
  const vize = kisa ? ZIYARETCI_VIZESI : KISA_DONEM_VIZESI
  const kalemler: Kalem[] = [
    { ad: `Kurs ücreti (${g.hafta} hafta)`, tutar: kurs, not: `Haftalık ${sterlin(haftalik)}${okul ? '' : `, ${g.sehir} okullarının ortancası`}` },
    { ad: 'Kayıt ücreti', tutar: DIL_KAYIT },
    { ad: g.konak === 'aile' ? 'Aile yanı konaklama' : 'Öğrenci yurdu', tutar: konaklama, not: `Haftalık yaklaşık ${sterlin(KONAKLAMA_HAFTALIK[g.konak][yer])}, yerleştirme ücreti dahil` },
    { ad: 'Yaşam ve harcama', tutar: harcamaHafta * g.hafta, not: g.konak === 'aile' ? 'Ulaşım, öğle yemekleri, telefon, gezme' : 'Yemek, ulaşım, telefon, gezme' },
    { ad: kisa ? 'Ziyaretçi vizesi' : 'Kısa dönem öğrenci vizesi', tutar: vize, not: kisa ? '6 aya kadar kurslar' : '6–11 ay İngilizce kursu' },
    { ad: 'Uçak ve havalimanı transferi', tutar: UCAK + TRANSFER },
  ]
  const toplam = kalemler.reduce((s, k) => s + k.tutar, 0)
  return {
    kalemler, toplam, aralik: [toplam * 0.88, toplam * 1.15], tum: null, vizeFonu: null,
    ozet: `Dil okulu, ${okul ? okul.ad : g.sehir}, ${g.hafta} hafta, ${g.konak === 'aile' ? 'aile yanı' : 'yurt'}`,
    takvim: [
      { ne: 'Kurs ve konaklama', zaman: 'Kayıtta', tutar: kurs + DIL_KAYIT + konaklama, not: 'Okullar genelde başlamadan önce tamamını ister' },
      { ne: kisa ? 'Ziyaretçi vizesi' : 'Kısa dönem vizesi', zaman: 'Vize başvurusunda', tutar: vize },
      { ne: 'Cep harçlığı', zaman: 'Her hafta', tutar: harcamaHafta },
    ],
  }
}
