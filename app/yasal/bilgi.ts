/**
 * Yasal sayfalarda görünen işletme bilgileri. BURAYI DOLDUR.
 * Boş ('') kalan her alan sayfada sarı köşeli parantezle görünür, sayfa "Taslak" sayılır
 * ve Google'a kapalı kalır. Hepsi dolunca taslak uyarısı kendiliğinden kalkar.
 */
export const BILGI = {
  unvan: '',        // İşletme sahibinin resmi adı soyadı (şahıs işletmesi / sole trader)
  adres: 'Gümüşsuyu, Mete Cd. No:20, 34437 Beyoğlu/İstanbul',        // Türkiye ofisi açık adresi
  ukAdres: '',      // İngiltere'deki iş adresi (sole trader için sahibinin iş adresi). İngiltere'de adres yoksa 'yok' yaz
  eposta: '',       // Müşterilerin yazacağı e-posta
  vergi: '',        // Türkiye vergi dairesi/no ve İngiltere KDV (VAT) no. KDV kaydı yoksa 'İngiltere KDV kaydı yok' yaz
  saklama: '',      // Başvuru bilgileri ne kadar saklanacak? Örn: '2 yıl'
  odeme: 'Stripe (Cal.com randevu sistemi üzerinden)',        // Ödeme kuruluşu
  degisiklik: '2 saat',   // Randevudan en geç ne kadar önce saat değiştirilebilir? Örn: '24 saat'
  gelmeme: '',      // Randevuya gelmeyene ne olur? Örn: 'bir kez ücretsiz yeni saat verilir'
  guncelleme: '',   // Yürürlük tarihi. Örn: '15 Aralık 2026'
}

const AD: Record<keyof typeof BILGI, string> = {
  unvan: 'işletme sahibinin adı soyadı', adres: 'açık adres', ukAdres: 'İngiltere iş adresi', eposta: 'e-posta', vergi: 'vergi bilgisi', saklama: 'saklama süresi',
  odeme: 'ödeme kuruluşu', degisiklik: 'değişiklik süresi', gelmeme: 'gelmeme kuralı', guncelleme: 'tarih',
}
export const b = (k: keyof typeof BILGI) => BILGI[k] || `[${AD[k]}]`
export const TASLAK = Object.values(BILGI).some((v) => !v)
export const TELEFON = '+44 7749 849 668'
/** Satıcının kimliği: şahıs işletmesi (Ltd şirket değildir). */
export const SATICI = () => `${b('unvan')}, AlazEdu adıyla faaliyet gösteren şahıs işletmesi (sole trader; şirket değildir)`
export const ADRESLER = () => `İngiltere: ${b('ukAdres')}. Türkiye ofisi: ${b('adres')}`

export type Bolum = { h: string; p?: string[]; list?: string[] }
