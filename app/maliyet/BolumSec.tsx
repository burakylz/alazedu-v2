'use client'
import { useEffect, useState } from 'react'
import { sade, aramaParcalari, eslesir, type Bolum } from './bolum'
import { sterlin, type Seviye, type Konum } from './hesap'
import AramaKutu from './AramaKutu'

const fiyat = (b: Bolum) => b.ucret[0] === b.ucret[2] ? sterlin(b.ucret[1]) : `${sterlin(b.ucret[0])} – ${sterlin(b.ucret[2])}`

/** Aranabilir bölüm seçimi. Üniversite seçiliyse o okulun bölümleri bir kez yüklenip tarayıcıda süzülür;
    seçili değilse yazdıkça bölgedeki tüm üniversitelerde aranır. */
export default function BolumSec({ seviye, konum, uniSlug, deger, degis }: {
  seviye: Seviye; konum: Konum; uniSlug: string; deger: Bolum | null; degis: (b: Bolum | null) => void
}) {
  const [metin, setMetin] = useState(deger?.ad ?? '')
  const [liste, setListe] = useState<Bolum[]>([])
  const [okulListesi, setOkulListesi] = useState<Bolum[] | null>(null)
  const [yukleniyor, setYukleniyor] = useState(false)
  const [arandi, setArandi] = useState(false)

  // Seçim dışarıdan gelirse (paylaşılan bağlantı) kutuya yaz
  useEffect(() => { if (deger) setMetin(deger.ad) }, [deger])

  // Üniversite seçiliyse bölümlerini bir kez al
  useEffect(() => {
    setOkulListesi(null)
    if (!uniSlug) return
    const c = new AbortController()
    fetch(`/api/bolumler?sv=${encodeURIComponent(seviye)}&uni=${encodeURIComponent(uniSlug)}`, { signal: c.signal })
      .then(r => r.json()).then(j => setOkulListesi(j.sonuc || [])).catch(() => {})
    return () => c.abort()
  }, [seviye, uniSlug])

  // Yazdıkça sonuçları güncelle (seçili bölümün adı yazılıysa tüm liste)
  const s = deger && metin === deger.ad ? '' : metin.trim()
  useEffect(() => {
    if (uniSlug) {
      if (!okulListesi) return
      const p = aramaParcalari(s)
      setListe(s && p.length ? okulListesi.filter(b => eslesir(sade(b.ad), p)) : okulListesi)
      return
    }
    setArandi(false)
    if (s.length < 2) { setListe([]); return }
    const c = new AbortController()
    setYukleniyor(true)
    const t = setTimeout(() => {
      fetch(`/api/bolumler?sv=${encodeURIComponent(seviye)}&konum=${konum}&q=${encodeURIComponent(s)}`, { signal: c.signal })
        .then(r => r.json()).then(j => { setListe(j.sonuc || []); setYukleniyor(false); setArandi(true) }).catch(() => {})
    }, 200)
    return () => { clearTimeout(t); c.abort() }
  }, [s, uniSlug, okulListesi, seviye, konum])

  const gosterilen = liste.slice(0, 60)
  const mesaj = !uniSlug && s.length < 2
    ? 'Türkçe ya da İngilizce yaz: psikoloji, hukuk, business… Önce üniversite seçersen o okulun bölümleri listelenir.'
    : (uniSlug ? okulListesi !== null : arandi) ? 'Bu aramayla bölüm bulamadık. Başka bir kelime dene ya da boş bırak.' : null

  return (
    <AramaKutu
      etiket="Bölüm"
      placeholder={uniSlug ? 'Bölüm ara ya da listeden seç' : 'Örn. psikoloji, hukuk, bilgisayar'}
      metin={metin}
      metinDegis={m => { setMetin(m); if (deger) degis(null) }}
      secenekler={gosterilen.map(b => ({ anahtar: b.ad, ad: b.ad, alt: uniSlug ? undefined : `${b.okul} üniversitede`, sag: fiyat(b) }))}
      secili={deger?.ad ?? null}
      sec={ad => { const b = liste.find(x => x.ad === ad); if (b) { degis(b); setMetin(b.ad) } }}
      temizle={() => { degis(null); setMetin('') }}
      baslik={uniSlug ? `${liste.length} bölüm · yıllık ücret` : `${liste.length} sonuç · yıllık ücret aralığı`}
      mesaj={mesaj}
      yukleniyor={yukleniyor && !uniSlug}
    />
  )
}
