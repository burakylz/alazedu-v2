/**
 * "Öğrencilerimiz" hikâyeleri (Instagram öne çıkanlarından).
 * Yeni hikâye eklemek için: fotoğrafı public/img/ogrenciler/ içine koy (büyük: N.jpg, yuvarlak küçük: N-k.jpg)
 * ve aşağıya bir satır ekle. Liste sırası sitedeki sıradır.
 */
export type Hikaye = { no: number; etiket: string; yazi: string }

export const HIKAYELER: Hikaye[] = [
  { no: 5, etiket: 'Exeter', yazi: 'Exeter Üniversitesi Hukuk bölümünden kabulünü aldık. Artık İngiltere’ye hazır!' },
  { no: 1, etiket: 'İftar', yazi: 'Foundation öğrencilerimizle Londra’da ramazan iftarı' },
  { no: 2, etiket: 'Efe', yazi: 'OnCampus öğrencimiz Efe' },
  { no: 3, etiket: 'Ege', yazi: 'Hertfordshire öğrencimiz Ege yola çıkıyor' },
  { no: 4, etiket: 'Sussex', yazi: 'Sussex’te hukuk okuyan öğrencimiz' },
  { no: 6, etiket: 'Bensu', yazi: 'Dil okulu öğrencimiz Bensu, hedefi Regent’s University' },
  { no: 7, etiket: 'Surrey', yazi: 'Surrey, OnCampus ve Kaplan öğrencilerimiz bir arada' },
  { no: 8, etiket: 'Queen Mary', yazi: 'Kaplan Queen Mary öğrencimiz' },
  { no: 9, etiket: 'Kadir', yazi: 'Loughborough öğrencimiz Kadir' },
]

export const INSTAGRAM = 'https://instagram.com/enesalazedu'

/** Instagram takipçi sayısı. Buraya gerçek sayıyı yaz (örn. 24500); boş (null) kalırsa sayı gösterilmez. */
export const TAKIPCI_ELLE: number | null = 20400

export async function takipci(): Promise<number | null> {
  return TAKIPCI_ELLE
}
export const kisa = (n: number) => new Intl.NumberFormat('tr-TR', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
