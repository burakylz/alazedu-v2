/**
 * Yasal sayfalarda görünen işletme bilgileri. BURAYI DOLDUR.
 * Boş ('') kalan her alan sayfada sarı köşeli parantezle görünür, sayfa "Taslak" sayılır
 * ve Google'a kapalı kalır. Hepsi dolunca taslak uyarısı kendiliğinden kalkar.
 */
export const BILGI = {
  unvan: 'Enes (AlazEdu)',        // Ad soyad ya da şirket unvanı
  adres: 'Gümüşsuyu, Mete Cd. No:20, 34437 Beyoğlu/İstanbul',        // Açık adres
  eposta: '',       // Müşterilerin yazacağı e-posta
  vergi: '',        // Vergi dairesi ve no (yoksa muhasebeciye sor)
  saklama: '',      // Başvuru bilgileri ne kadar saklanacak? Örn: '2 yıl'
  odeme: 'Shopier',        // Ödeme kuruluşu. Örn: 'Shopier'
  degisiklik: '2 saat',   // Randevudan en geç ne kadar önce saat değiştirilebilir? Örn: '24 saat'
  gelmeme: '',      // Randevuya gelmeyene ne olur? Örn: 'bir kez ücretsiz yeni saat verilir'
  guncelleme: '',   // Yürürlük tarihi. Örn: '15 Aralık 2026'
}

const AD: Record<keyof typeof BILGI, string> = {
  unvan: 'ad soyad / unvan', adres: 'açık adres', eposta: 'e-posta', vergi: 'vergi bilgisi', saklama: 'saklama süresi',
  odeme: 'ödeme kuruluşu', degisiklik: 'değişiklik süresi', gelmeme: 'gelmeme kuralı', guncelleme: 'tarih',
}
export const b = (k: keyof typeof BILGI) => BILGI[k] || `[${AD[k]}]`
export const TASLAK = Object.values(BILGI).some((v) => !v)
export const TELEFON = '+44 7749 849 668'

export type Bolum = { h: string; p?: string[]; list?: string[] }
