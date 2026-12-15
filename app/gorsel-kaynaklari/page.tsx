import fs from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import GORSELLER from './gorseller.json'

/**
 * Sitede kullanılan Wikimedia Commons görsellerinin yazar ve lisans bilgileri.
 * CC BY / CC BY-SA lisansları her görsel için yazar, lisans ve kaynak bağlantısı ister.
 * Yeni bir Wikimedia görseli eklersen gorseller.json'a da ekle.
 */
type G = { ad: string; sayfa: string; yazar: string; lisans: string; lisansUrl: string; gorsel: string; kullanim: string[] }

const nav = fs.readFileSync(path.join(process.cwd(), 'app', 'partials.html'), 'utf8')

export const metadata: Metadata = {
  title: 'Görsel Kaynakları ve Lisanslar',
  description: 'AlazEdu sitesinde kullanılan görsellerin yazarları, lisansları ve kaynakları.',
  alternates: { canonical: 'https://www.alazedu.com/gorsel-kaynaklari' },
}

export default function Page() {
  const liste = GORSELLER as G[]
  const p = { color: 'var(--mut)', fontSize: 16, lineHeight: 1.75, margin: '0 0 10px' }
  const a = { color: 'var(--txt)', textDecoration: 'underline' }
  return (
    <>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav.split('<!--SPLIT-->')[0] }} />
      <main id="icerik" tabIndex={-1}>
        <section className="sec" style={{ paddingTop: 48, paddingBottom: 60 }}>
          <div className="wrap" style={{ maxWidth: 920 }}>
            <div className="eyebrow">Yasal</div>
            <h1 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(30px,5vw,42px)', lineHeight: 1.1, margin: '12px 0 16px' }}>Görsel kaynakları ve lisanslar</h1>
            <p style={p}>Şehir ve kampüs fotoğraflarının bir kısmı Wikimedia Commons’tan alınmıştır ve aşağıda belirtilen açık lisanslarla kullanılmaktadır. Görseller sitede yalnızca boyutlandırılmış ve kırpılmıştır. Her görselin yazarı, lisansı ve orijinal kaynağı aşağıdadır.</p>
            <p style={p}>Okul, üniversite ve kurum logoları ile adları ilgili kurumların tescilli markalarıdır; yalnızca okulu tanıtmak amacıyla gösterilir ve aksi belirtilmedikçe bir ortaklık veya onay anlamına gelmez.</p>
            <p style={{ ...p, fontSize: 14, color: 'var(--mut2)' }}>Bir görselin hakları sana aitse ve bilgilerde hata ya da izinsiz kullanım olduğunu düşünüyorsan bize WhatsApp’tan (+44 7749 849 668) yaz; inceleyip gerekirse hemen kaldırırız.</p>

            <ul style={{ listStyle: 'none', padding: 0, margin: '28px 0 0', display: 'grid', gap: 12 }}>
              {liste.map((g) => (
                <li key={g.sayfa} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: 12, border: '1px solid var(--line)', borderRadius: 12 }}>
                  {g.gorsel && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={g.gorsel} alt="" width={96} height={64} loading="lazy" style={{ width: 96, height: 64, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                  )}
                  <div style={{ minWidth: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--mut)' }}>
                    <a href={g.sayfa} target="_blank" rel="noopener noreferrer" style={{ ...a, fontWeight: 600, overflowWrap: 'anywhere' }}>{g.ad}</a>
                    <div>Yazar: {g.yazar}</div>
                    <div>
                      Lisans:{' '}
                      {g.lisansUrl ? <a href={g.lisansUrl} target="_blank" rel="noopener noreferrer" style={a}>{g.lisans}</a> : g.lisans}
                      {g.kullanim.length > 0 && <span style={{ color: 'var(--mut2)' }}> · Kullanıldığı yer: {g.kullanim.join(', ')}</span>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav.split('<!--SPLIT-->')[1] }} />
    </>
  )
}
