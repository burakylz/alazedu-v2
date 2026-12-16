import type { Metadata } from 'next'
import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import { JsonLd, yol, SITE } from '../lib/schema'
import { ADRES } from '../randevu/ayar'
import Hikayeler from '../ogrenciler/Hikayeler'
import { takipci, kisa } from '../ogrenciler/veri'

export const metadata: Metadata = {
  title: 'Hakkımızda — Londra ve İstanbul’da Yurtdışı Eğitim Danışmanlığı',
  description: "AlazEdu'yu tanı: İngiltere'de okumuş danışmanlardan oluşan Londra merkezli ekip, İstanbul Taksim'de merkez ofis. Kurucumuz Enes, Birkbeck, University of London mezunu.",
  alternates: { canonical: `${SITE}/hakkimizda` },
}
const nav = fs.readFileSync(path.join(process.cwd(), 'app', 'partials.html'), 'utf8').split('<!--SPLIT-->')
const HARITA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('AlazEdu ' + ADRES)}`
const ok = <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>

const HIZMET: [string, string, string][] = [
  ['Üniversiteler', 'Foundation, lisans, yüksek lisans ve MBA başvuruları', '/universiteler'],
  ['Dil Okulları', 'Genel İngilizce, IELTS ve iş İngilizcesi', '/dil-okullari'],
  ['Yaz Okulları', '7-17 yaş ve yetişkinler için yaz programları', '/yaz-okullari'],
  ['Lise Staj', '15-18 yaş için Londra kariyer programları', '/lise-staj'],
]
const ADIM: [string, string][] = [
  ['Danışmanlık', 'Hedeflerini ve bütçeni birlikte belirleriz.'],
  ['Program seçimi', 'Sana en uygun okul ve programı seçeriz.'],
  ['Kabul & vize', 'Başvuru ve kabulü yönetir, vize belgelerinde yanında oluruz.'],
  ['Yola çık', 'Konaklama ve oryantasyonla seni uğurlarız.'],
]

export default async function Hakkimizda() {
  const t = await takipci()
  return (
    <>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav[0] }} />
      <JsonLd data={yol([['Hakkımızda', '/hakkimizda']])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'AlazEdu Hakkımızda', url: `${SITE}/hakkimizda`, about: { '@id': `${SITE}/#kurum` } }} />
      <main id="icerik" tabIndex={-1}>
        <section className="sec abt-top"><div className="wrap">
          <div className="eyebrow">Hakkımızda</div>
          <h1>İngiltere&apos;yi yaşamış bir ekip, yolun başında yanında.</h1>
          <p className="lead">AlazEdu, İngiltere&apos;de okumuş ve bu süreci bizzat yaşamış danışmanlardan oluşan, Londra merkezli bir yurtdışı eğitim danışmanlığıdır. Türkiye&apos;deki merkez ofisimiz İstanbul Taksim&apos;de.</p>
          <ul className="abt-facts">
            <li><b>~5 yıl</b><span>öğrencileri İngiltere&apos;ye taşıyoruz</span></li>
            <li><b>Londra + İstanbul</b><span>iki ülkede ekip</span></li>
            <li><b>6 il</b><span>Taksim merkez ofis ve 5 ilde hizmet</span></li>
            <li><b>1,1 milyon+</b><span>Instagram video izlenmesi</span></li>
          </ul>
        </div></section>

        <section className="sec abt-story"><div className="wrap aboutx">
          <div className="photos"><img src="/img/ogrenci-danismanlik.jpg" alt="Danışmanlık görüşmesi" /><img src="/img/ogrenci-havalimani.jpg" alt="Yola çıkış, İstanbul Havalimanı" /></div>
          <div>
            <h2>Hikâyemiz</h2>
            <p>AlazEdu, kurucumuz <b>Enes</b>&apos;in Londra&apos;da <b>Birkbeck, University of London</b>&apos;da lisans eğitimini tamamlamasının ardından eğitim sektörüne adım atmasıyla doğdu. Yaklaşık <b>5 yıldır</b> öğrencileri İngiltere&apos;nin köklü üniversiteleri ve dil okullarıyla buluşturuyoruz.</p>
            <p>Bir öğrencinin yaşadığı her adımı (okul seçimi, başvuru, kabul, vize, ilk günler) biz de yaşadık. Bu yüzden başvurudan kabule, vizeden konaklamaya kadar her adımda hem <b>Londra&apos;da</b> hem <b>Türkiye&apos;de</b> yanındayız.</p>
          </div>
        </div></section>

        <section className="sec abt-team"><div className="wrap">
          <div className="head"><h2>Kiminle görüşeceksin?</h2></div>
          <div className="abt-person">
            <span className="abt-av" aria-hidden="true">E</span>
            <div>
              <b>Enes</b>
              <span className="rol">Kurucu ve eğitim danışmanı</span>
              <p>Birkbeck, University of London mezunu. İngiltere&apos;de öğrenci olmanın ne demek olduğunu bilen biri olarak her öğrenciyle birebir ilgileniyor. Randevularda doğrudan Enes ile görüşürsün.</p>
              <div className="abt-cta"><Link href="/randevu?tur=online" className="btn-gold">Online Randevu Al</Link><Link href="/randevu?tur=yuzyuze" className="btn-ghost">Yüz Yüze Randevu Al</Link></div>
            </div>
          </div>
        </div></section>

        <section className="sec hk-band"><div className="wrap">
          <div className="head"><h2>Öğrencilerimiz</h2><p>Instagram hikâyelerimizden kareler.</p></div>
          <Hikayeler takipciMetni={t ? kisa(t) : null} />
        </div></section>

        <section className="sec abt-what"><div className="wrap">
          <div className="head"><h2>Neler yapıyoruz?</h2><p>Okul seçiminden İngiltere&apos;deki ilk haftana kadar tüm süreç tek elden.</p></div>
          <div className="abt-grid">
            {HIZMET.map(([b, s, h]) => <Link key={h} href={h} className="abt-card"><b>{b}</b><span>{s}</span>{ok}</Link>)}
          </div>
        </div></section>

        <section className="sec yband"><div className="wrap">
          <div className="head"><h2>Nasıl çalışıyoruz?</h2></div>
          <div className="steps"><i className="stepline" aria-hidden="true" />
            {ADIM.map(([b, s], i) => <div className="step" key={b}><div className="no">{i + 1}</div><b>{b}</b><span>{s}</span></div>)}
          </div>
        </div></section>

        <section className="sec abt-office"><div className="wrap">
          <div className="head"><h2>Ofislerimiz</h2></div>
          <div className="abt-grid two">
            <div className="abt-card static"><b>İstanbul (merkez)</b><span>{ADRES}</span><a href={HARITA} target="_blank" rel="noopener">Haritada aç</a></div>
            <div className="abt-card static"><b>Londra</b><span>Birleşik Krallık. İngiltere&apos;ye vardığında da yanındayız.</span><a href="https://wa.me/447749849668">WhatsApp&apos;tan yaz</a></div>
          </div>
          <p className="abt-tel">Telefon ve WhatsApp: <a href="tel:+447749849668">+44 7749 849 668</a></p>
        </div></section>
      </main>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav[1] }} />
    </>
  )
}
