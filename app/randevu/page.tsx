import type { Metadata } from 'next'
import { preconnect } from 'react-dom'
import Ic from '@/app/Ic'
import { CAL_LINK, DANISMAN } from './ayar'
import Cerceve from './Cerceve'
import './randevu.css'

export const metadata: Metadata = {
  title: 'Randevu Al',
  description: 'Yurt dışı eğitim danışmanlığı için online birebir görüşme randevusu al.',
  alternates: { canonical: 'https://www.alazedu.com/randevu' },
}

export default function Page() {
  // Cal.com'a bağlantıyı sayfa açılır açılmaz kur, takvim daha erken gelsin.
  preconnect('https://cal.com')
  preconnect('https://app.cal.com')
  const s = { display: 'flex', gap: 12, alignItems: 'flex-start', color: 'var(--mut)', fontSize: 15.5, lineHeight: 1.5 }
  return (
    <Cerceve>
      <section className="sec" style={{ paddingTop: 60, paddingBottom: 50 }}>
        <div className="wrap">
          <div style={{ maxWidth: 720 }}>
            <div className="eyebrow">Randevu Al</div>
            <h1 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 46, lineHeight: 1.08, letterSpacing: '-.015em', margin: '14px 0 16px' }}>{DANISMAN} ile birebir görüş</h1>
            <p style={{ color: 'var(--mut)', fontSize: 16.5, lineHeight: 1.8 }}>Okul seçimi, başvuru, vize ve bütçe: aklındaki her şeyi 60 dakikada konuşalım.</p>
            <div style={{ marginTop: 22, display: 'grid', gap: 12 }}>
              <div style={s}><Ic n="chat" /> <span>Görüşme yerini takvimde seçebilirsin; randevu bilgileri e-postana gelir</span></div>
              <div style={s}><Ic n="check" /> <span>Ödeme kartla, güvenli şekilde alınır.</span></div>
            </div>
          </div>
          <div className="calkutu">
            <div className="calyuk" aria-hidden="true">Takvim yükleniyor…</div>
            <iframe
              src={`${CAL_LINK}?embed=true&theme=light&layout=month_view`}
              title="Randevu takvimi"
              allow="payment"
            />
          </div>
          <p style={{ marginTop: 14, fontSize: 14, color: 'var(--mut)' }}>
            Takvim açılmıyorsa <a href={CAL_LINK} target="_blank" rel="noopener" style={{ color: 'inherit', textDecoration: 'underline' }}>buradan randevu al</a>.
          </p>
        </div>
      </section>
    </Cerceve>
  )
}
