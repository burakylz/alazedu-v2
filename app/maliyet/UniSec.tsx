'use client'
import { useEffect, useMemo, useState } from 'react'
import { sade } from './bolum'
import { sterlin, type Seviye, type UniOzet } from './hesap'
import AramaKutu from './AramaKutu'

// "Regent's" → "regents": kesme işareti aramayı bozmasın
const ara = (x: string) => sade(x.replace(/['’]/g, ''))

/** Aranabilir üniversite seçimi. Liste zaten sayfada; arama tarayıcıda yapılır. Boş bırakılırsa ortalama alınır. */
export default function UniSec({ uniler, seviye, deger, degis }: {
  uniler: UniOzet[]; seviye: Seviye; deger: string; degis: (slug: string) => void
}) {
  const secili = uniler.find(u => u.slug === deger) || null
  const [metin, setMetin] = useState(secili?.ad ?? '')
  // Seçim dışarıdan gelirse (paylaşılan bağlantı) kutuya yaz
  useEffect(() => { if (secili) setMetin(secili.ad) }, [secili?.slug])

  const s = secili && metin === secili.ad ? '' : ara(metin)
  const sonuc = useMemo(() => {
    const p = s.split(' ').filter(Boolean)
    return p.length ? uniler.filter(u => { const a = ara(u.ad + ' ' + u.sehir); return p.every(x => a.includes(x)) }) : uniler
  }, [s, uniler])

  return (
    <AramaKutu
      etiket="Üniversite"
      placeholder="Bilmiyorsan boş bırak, ortalama alınır"
      metin={metin}
      metinDegis={m => { setMetin(m); if (deger) degis('') }}
      secenekler={sonuc.map(u => {
        const f = u.ucret[seviye]
        return { anahtar: u.slug, ad: u.ad, alt: u.sehir, sag: f ? (f[0] === f[2] ? sterlin(f[1]) : `${sterlin(f[0])} – ${sterlin(f[2])}`) : undefined }
      })}
      secili={deger || null}
      sec={slug => { const u = uniler.find(x => x.slug === slug); if (u) { degis(slug); setMetin(u.ad) } }}
      temizle={() => { degis(''); setMetin('') }}
      baslik={`${sonuc.length} üniversite · yıllık ücret`}
      mesaj="Bu isimle üniversite bulamadık. Boş bırakırsan ortalama alınır."
    />
  )
}
