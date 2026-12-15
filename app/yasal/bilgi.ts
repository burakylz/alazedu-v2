/**
 * Yasal sayfalarda görünen işletme bilgileri. BURAYI DOLDUR.
 * Boş ('') kalan her alan sayfada sarı köşeli parantezle görünür, sayfa "Taslak" sayılır
 * ve Google'a kapalı kalır. Hepsi dolunca taslak uyarısı kendiliğinden kalkar.
 */
export const BILGI = {
  unvan: 'Enes',        // Satıcı adı
  adres: 'Gümüşsuyu, Mete Cd. No:20, 34437 Beyoğlu/İstanbul',        // Türkiye ofisi açık adresi
  saklama: '2 yıl',      // Başvuru bilgileri ne kadar saklanacak? Örn: '2 yıl'
  odeme: 'Stripe (Cal.com randevu sistemi üzerinden)',        // Ödeme kuruluşu
  degisiklik: '2 saat',   // Randevudan en geç ne kadar önce saat değiştirilebilir? Örn: '24 saat'
  gelmeme: 'ödediğin ücret iade edilmez',      // Randevuya gelmeyene ne olur? Örn: 'bir kez ücretsiz yeni saat verilir'
  guncelleme: '15 Aralık 2026',   // Yürürlük tarihi. Örn: '15 Aralık 2026'
}

const AD: Record<keyof typeof BILGI, string> = {
  unvan: 'satıcı adı', adres: 'açık adres', saklama: 'saklama süresi',
  odeme: 'ödeme kuruluşu', degisiklik: 'değişiklik süresi', gelmeme: 'gelmeme kuralı', guncelleme: 'tarih',
}
export const b = (k: keyof typeof BILGI) => BILGI[k] || `[${AD[k]}]`
export const TASLAK = Object.values(BILGI).some((v) => !v)
export const TELEFON = '+44 7749 849 668'
/** Satıcının kimliği: şahıs işletmesi (Ltd şirket değildir). */
export const SATICI = () => b('unvan')

export type Bolum = { h: string; p?: string[]; list?: string[] }
