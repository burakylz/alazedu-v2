'use client'
import { useEffect, useState } from 'react'
import Ic from '@/app/Ic'

const WA = '447749849668'
const KONU: Record<string, string> = { 'dil-okulu': 'dil okulu', 'yaz-okulu': 'yaz okulu', 'lise-staj': 'lise staj programı', universite: 'üniversite' }

function mesaj(konu: string, secim: string) {
  let m = konu ? `Merhaba, İngiltere'de ${konu} hakkında danışmanlık almak istiyorum.` : "Merhaba, İngiltere'de eğitim hakkında danışmanlık almak istiyorum."
  if (secim) m += ` (${secim})`
  return m
}

export default function Secenekler() {
  const [secim, setSecim] = useState('')
  const [wa, setWa] = useState(`https://wa.me/${WA}?text=${encodeURIComponent(mesaj('', ''))}`)

  // Okul ya da arama sayfasından gelen seçim WhatsApp mesajına eklenir.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const s = [q.get('okul'), q.get('sehir'), q.get('sure'), q.get('tarih')].filter(Boolean).join(' · ').slice(0, 200)
    setSecim(s)
    setWa(`https://wa.me/${WA}?text=${encodeURIComponent(mesaj(KONU[q.get('konu') || ''] || '', s))}`)
  }, [])

  return (
    <div className="secim">
      {secim && <div className="picked">Seçimin: <b>{secim}</b></div>}
      <a className="secimkart s-wa" href={wa} target="_blank" rel="noopener">
        <span className="secimic"><Ic n="chat" /></span>
        <span className="secimtx">
          <b>WhatsApp’tan yaz</b>
          <span>Sorunu yaz, danışmanımız WhatsApp’tan dönsün. Form yok, bekleme yok.</span>
        </span>
        <span className="secimok" aria-hidden="true">→</span>
      </a>
      <a className="secimkart s-cal" href="/randevu">
        <span className="secimic"><Ic n="cal" /></span>
        <span className="secimtx">
          <b>Randevu al</b>
          <span>Enes ile 60 dakikalık birebir görüşme. Takvimden sana uyan günü ve saati seç.</span>
        </span>
        <span className="secimok" aria-hidden="true">→</span>
      </a>
      <p className="secimnot">Randevu görüşmesi ücretlidir; ücret, ödeme adımından önce takvimde gösterilir. WhatsApp’tan yazmak ücretsizdir.</p>
    </div>
  )
}
