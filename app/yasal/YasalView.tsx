import fs from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import Link from 'next/link'
import { b, Bolum, TASLAK } from './bilgi'

const nav = fs.readFileSync(path.join(process.cwd(), 'app', 'partials.html'), 'utf8')
const SAYFALAR = [['/gizlilik', 'Gizlilik ve KVKK'], ['/iptal-iade', 'İptal ve İade'], ['/mesafeli-satis', 'Mesafeli Satış Sözleşmesi']]

// Doldurulmamış [köşeli parantezli] alanları sarıyla işaretler.
function Metin({ t }: { t: string }) {
  return <>{t.split(/(\[[^\]]+\])/).map((x, i) => x.startsWith('[') ? <mark key={i} style={{ background: '#ffe08a', color: '#0a1426', padding: '0 4px', borderRadius: 4 }}>{x}</mark> : x)}</>
}

export function yasalMeta(title: string, description: string, yol: string): Metadata {
  return { title, description, alternates: { canonical: `https://www.alazedu.com${yol}` }, robots: TASLAK ? { index: false, follow: true } : undefined }
}

export default function YasalView({ yol, baslik, giris, bolumler }: { yol: string; baslik: string; giris: string; bolumler: Bolum[] }) {
  const p = { color: 'var(--mut)', fontSize: 16, lineHeight: 1.75, margin: '0 0 10px' }
  return (
    <>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav.split('<!--SPLIT-->')[0] }} />
      <main id="icerik" tabIndex={-1}>
        <section className="sec" style={{ paddingTop: 48, paddingBottom: 60 }}>
          <div className="wrap" style={{ maxWidth: 820 }}>
            {TASLAK && <div role="note" style={{ background: '#fff4cc', border: '1px solid #e8c34a', color: '#0a1426', borderRadius: 12, padding: '14px 18px', fontSize: 15, marginBottom: 24 }}><b>Taslak metin.</b> Sarı alanlar tamamlanıp bir hukukçu onayladıktan sonra geçerli olacaktır.</div>}
            <div className="eyebrow">Yasal</div>
            <h1 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(30px,5vw,42px)', lineHeight: 1.1, margin: '12px 0 16px' }}>{baslik}</h1>
            <p style={{ ...p, fontSize: 17 }}><Metin t={giris} /></p>
            <p style={{ ...p, fontSize: 14, color: 'var(--mut2)' }}>Yürürlük tarihi: <Metin t={b('guncelleme')} /></p>
            {bolumler.map((s, i) => (
              <div key={s.h} style={{ marginTop: 30 }}>
                <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 21, marginBottom: 10 }}>{i + 1}. {s.h}</h2>
                {s.p?.map((x) => <p key={x} style={p}><Metin t={x} /></p>)}
                {s.list && <ul style={{ margin: '4px 0 0', paddingLeft: 22, listStyle: 'disc', display: 'grid', gap: 7 }}>{s.list.map((x) => <li key={x} style={{ color: 'var(--mut)', fontSize: 16, lineHeight: 1.65 }}><Metin t={x} /></li>)}</ul>}
              </div>
            ))}
            <div style={{ marginTop: 44, paddingTop: 20, borderTop: '1px solid var(--line)', display: 'flex', flexWrap: 'wrap', gap: '10px 22px' }}>
              {SAYFALAR.filter(([h]) => h !== yol).map(([h, t]) => <Link key={h} href={h} style={{ color: 'var(--txt)', fontWeight: 600, textDecoration: 'underline', padding: '10px 0' }}>{t}</Link>)}
            </div>
          </div>
        </section>
      </main>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav.split('<!--SPLIT-->')[1] }} />
    </>
  )
}
