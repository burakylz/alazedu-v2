import type { Metadata } from 'next'
import Link from 'next/link'
import { takipci, kisa, INSTAGRAM } from '../ogrenciler/veri'
import './ig.css'

export const metadata: Metadata = {
  title: { absolute: "AlazEdu · İngiltere'de eğitim" },
  description: "İngiltere'de okuduk, sıra sende. WhatsApp'tan yaz, randevu al ya da okuma maliyetini hesapla.",
  // Instagram biyografisindeki bağlantı: arama sonuçlarında ana sayfayla yarışmasın
  robots: { index: false, follow: true },
}

const WA = '447749849668'
const YOUTUBE = 'https://www.youtube.com/@enesalazedu'

/** En çok izlenen Reels (ana sayfadaki listeyle aynı) */
const REELS: [string, string, string][] = [
  ['DCuJmvrsAwn', "İngiltere'de basketbol bursuyla finans okumak", '687 bin'],
  ['DaPuePhqBoi', "İngiltere'de YKS sıralaman üniversiteler için önemli değil", '294 bin'],
  ['DSHzLEviqTZ', "İngiltere'de üniversite okumak: genel özet", '76,9 bin'],
]
const PROGRAMLAR: [string, string, string][] = [
  ['Üniversite', 'Foundation, lisans, yüksek lisans', '/universiteler'],
  ['Dil okulu', '2 haftadan 1 yıla İngilizce', '/dil-okullari'],
  ['Yaz okulu', '7-17 yaş, konaklama dahil', '/yaz-okullari'],
  ['Lise staj', '15-18 yaş, Londra kariyer programları', '/lise-staj'],
]

const ok = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>

/** Gönderi etiketini temizler: /ig?v=qmul-tur → "qmul-tur" */
function etiket(v: string | string[] | undefined) {
  const s = (Array.isArray(v) ? v[0] : v || '').toLowerCase().replace(/[^a-z0-9ğüşıöç_-]/g, '').slice(0, 40)
  return s || null
}

export default async function InstagramSayfasi({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const v = etiket((await searchParams).v)
  const t = await takipci()
  const mesaj = `Merhaba, Instagram'dan geliyorum${v ? ` (${v})` : ''}. İngiltere'de eğitim hakkında bilgi almak istiyorum.`
  const ek = v ? `?k=ig-${v}` : '?k=ig'

  return (
    <main id="icerik" tabIndex={-1} className="bio">
      <div className="bio-wrap">
        <header className="bio-head">
          <Link href="/" className="bio-logo" aria-label="AlazEdu ana sayfa"><span className="mark">A</span></Link>
          <h1>İngiltere&apos;de okuduk, <span className="y">sıra sende.</span></h1>
          <p>Londra ve İstanbul&apos;daki ekibimizle okul seçiminden vizeye, konaklamadan ilk güne kadar yanındayız.</p>
          {t && <p className="bio-stat"><a href={INSTAGRAM} target="_blank" rel="noopener">@enesalazedu</a> · {kisa(t)} takipçi · 1,1 milyon+ izlenme</p>}
        </header>

        <div className="bio-ana">
          <a className="bio-btn bio-wa" href={`https://wa.me/${WA}?text=${encodeURIComponent(mesaj)}`} target="_blank" rel="noopener">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" /></svg>
            <span><b>WhatsApp&apos;tan yaz</b><small>Genelde aynı gün dönüyoruz</small></span>
          </a>
          <Link className="bio-btn bio-cal" href="/randevu"><span><b>Randevu al</b><small>Online ya da Taksim ofiste görüşme</small></span>{ok}</Link>
          <Link className="bio-btn bio-hes" href={`/maliyet${ek}`}><span><b>Maliyetini hesapla</b><small>Okul, konaklama, vize: yaklaşık ne tutar?</small></span>{ok}</Link>
        </div>

        <section aria-labelledby="bio-prog">
          <h2 id="bio-prog">Ne okumak istiyorsun?</h2>
          <ul className="bio-prog">
            {PROGRAMLAR.map(([ad, alt, href]) => (
              <li key={href}><Link href={href}><b>{ad}</b><small>{alt}</small></Link></li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bio-vid">
          <h2 id="bio-vid">En çok izlenenler</h2>
          <ul className="bio-reels">
            {REELS.map(([id, baslik, izlenme]) => (
              <li key={id}>
                <a href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener" aria-label={`Instagram'da izle: ${baslik} (${izlenme} izlenme)`}>
                  <img src={`/img/ig/${id}.webp`} alt="" width="360" height="640" loading="lazy" />
                  <span className="bio-izl">{izlenme}</span>
                  <span className="bio-rt">{baslik}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="bio-link" href={YOUTUBE} target="_blank" rel="noopener">YouTube&apos;da kampüs turları {ok}</a>
          <Link className="bio-link" href="/rehberler">Vize, başvuru ve burs rehberleri {ok}</Link>
          <Link className="bio-link" href="/">Web sitemiz {ok}</Link>
        </section>

        <footer className="bio-foot">İstanbul, Taksim · Londra, UK · <a href="tel:+447749849668">+44 7749 849 668</a></footer>
      </div>
    </main>
  )
}
