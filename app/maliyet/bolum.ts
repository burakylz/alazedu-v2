/* Bölüm araması: hem sunucudaki servis hem tarayıcıdaki liste bunu kullanır.
   Bölüm adları İngilizce; Türkçe yazılan aramalar burada İngilizce karşılıklarına çevrilir. */

export type Bolum = { ad: string; ucret: [number, number, number]; okul?: number }

/** Küçük harf, Türkçe karakterler sadeleşmiş: "Bilgisayar Mühendisliği" → "bilgisayar muhendisligi" */
export const sade = (s: string) => s.replace(/İ/g, 'i').replace(/I/g, 'i').toLowerCase().replace(/ı/g, 'i')
  .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()

// Türkçe kelime kökü → İngilizce bölüm adında aranacak parça(lar)
const SOZLUK: [string, string][] = [
  ['psikoloji', 'psycholog'], ['hukuk', 'law'], ['isletme', 'business'], ['bilgisayar', 'computer'], ['muhendis', 'engineering'],
  ['tip', 'medicine'], ['ekonomi', 'economics'], ['iktisat', 'economics'], ['mimar', 'architect'], ['finans', 'financ'],
  ['muhasebe', 'account'], ['pazarlama', 'marketing'], ['uluslararasi', 'international'], ['iliski', 'relations'], ['siyaset', 'politic'],
  ['tasarim', 'design'], ['moda', 'fashion'], ['medya', 'media'], ['iletisim', 'communication'], ['egitim', 'education'],
  ['hemsire', 'nursing'], ['eczaci', 'pharma'], ['dis hekim', 'dent'], ['biyoloji', 'biolog'], ['kimya', 'chemi'],
  ['fizik', 'physic'], ['matematik', 'math'], ['tarih', 'history'], ['edebiyat', 'literature'], ['ingiliz', 'english'],
  ['sanat', 'art'], ['muzik', 'music'], ['turizm', 'touris'], ['otel', 'hospitality'], ['spor', 'sport'],
  ['veri', 'data'], ['yapay', 'artificial'], ['zeka', 'intelligence'], ['siber', 'cyber'], ['guvenlik', 'security'],
  ['makine', 'mechanical'], ['elektronik', 'electronic'], ['elektrik', 'electric'], ['insaat', 'civil'], ['yazilim', 'software'],
  ['gazete', 'journalism'], ['sosyoloji', 'sociolog'], ['felsefe', 'philosoph'], ['kriminoloji', 'criminolog'], ['halkla', 'public relations'],
  ['insan kaynak', 'human resource'], ['lojistik', 'logistic'], ['gayrimenkul', 'real estate'], ['oyun', 'game'], ['animasyon', 'animation'],
  ['fotograf', 'photograph'], ['grafik', 'graphic'], ['ic mimar', 'interior'], ['sinema', 'film'], ['tiyatro', 'drama'],
  ['dans', 'dance'], ['beslenme', 'nutrition'], ['diyet', 'dietetic'], ['fizyoterapi', 'physiotherap'], ['veteriner', 'veterinar'],
  ['cevre', 'environment'], ['enerji', 'energy'], ['havacilik', 'aero'], ['uzay', 'space'], ['robot', 'robot'],
  ['yonetim', 'management'], ['girisim', 'entrepreneur'], ['banka', 'bank'], ['istatistik', 'statistic'], ['dilbilim', 'linguistic'],
  ['ceviri', 'translation'], ['saglik', 'health'], ['biyomedikal', 'biomedical'], ['genetik', 'genetic'], ['norobilim', 'neuroscience'],
  ['jeoloji', 'geolog'], ['cografya', 'geograph'], ['arkeoloji', 'archaeolog'], ['antropoloji', 'anthropolog'], ['kimya muhendis', 'chemical engineering'],
  ['yazarlik', 'writing'], ['reklam', 'advertising'], ['sosyal hizmet', 'social work'], ['ogretmen', 'teaching'], ['cocuk', 'child'],
]
const ATLA = new Set(['ve', 'bolumu', 'bolum', 'lisans', 'yuksek', 'and', 'of', 'the', 'in', 'with'])

/** Arama metnini, bölüm adında bulunması gereken parçalara çevirir.
    Türkçe kelimeler ekleriyle de tanınır: "mühendisliği" → engineering */
export function aramaParcalari(sorgu: string): string[] {
  const k = sade(sorgu).split(' ').filter(Boolean)
  const parcalar: string[] = []
  for (let i = 0; i < k.length; i++) {
    const iki = SOZLUK.find(([tr]) => tr.includes(' ') && `${k[i]} ${k[i + 1] ?? ''}`.startsWith(tr))
    if (iki) { parcalar.push(...iki[1].split(' ')); i++; continue }
    const bir = SOZLUK.find(([tr]) => !tr.includes(' ') && k[i].startsWith(tr))
    if (bir) parcalar.push(...bir[1].split(' '))
    else if (k[i].length >= 2 && !ATLA.has(k[i])) parcalar.push(k[i])
  }
  return parcalar
}

export const eslesir = (adSade: string, parcalar: string[]) => parcalar.length > 0 && parcalar.every(p => adSade.includes(p))
