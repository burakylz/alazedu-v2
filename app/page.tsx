import fs from 'fs'
import path from 'path'
import data from './universiteler/universities.json'
import dil from './dil-okullari/languageschools.json'
import yaz from './yaz-okullari/summerschools.json'
import { JsonLd, sss, sssHtml } from './lib/schema'
import Hikayeler from './ogrenciler/Hikayeler'
import { takipci, kisa } from './ogrenciler/veri'
import { uniOzetleri, dilOzetleri, sterlinKuru } from './maliyet/veri'
import { uniHesapla, dilHesapla, sterlin, lira } from './maliyet/hesap'

const read = (f: string) => fs.readFileSync(path.join(process.cwd(), 'app', f), 'utf8')
const [top, foot] = read('partials.html').split('<!--SPLIT-->')

const top8: [string, string, string, string][] = [
  ["King's College London", 'Londra', 'QS #40', '▲ +45%'],
  ['Queen Mary University of London', 'Londra', 'QS #120', '▲ +52%'],
  ['The University of Manchester', 'Manchester', 'QS #34', '▲ +82%'],
  ["City St George's, University of London", 'Londra', '', '▲ +65%'],
  ['University College London (UCL)', 'Londra', 'QS #9', '↗ +4%'],
  ['The University of Westminster', 'Londra', '', '▲ +58%'],
  ['The University of Greenwich', 'Londra', '', '▲ +121%'],
  ['University of Nottingham', 'Nottingham', 'QS #108', '▲ +32%'],
]
const norm = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/^the /, '').replace(/[^a-z ]/g, '').trim()
const slugs = new Map(((data as any).universities as { name: string; slug: string }[]).map((u) => [norm(u.name), u.slug]))
const cards = top8.map(([n, c, qs, tr], i) => {
  const slug = slugs.get(norm(n))
  return `<a class="brow" href="/universiteler${slug ? '/' + slug : ''}"><span>${i + 1}</span><span class="bn">${n}</span><span>${c}</span><span>${qs.replace('QS ', '') || '–'}</span><span class="tr">${tr.replace(/^\S+ /, '')}</span></a>`
}).join('')

const cityList = (rows: any[]) => Array.from(new Set(rows.map((r) => r.city as string))).filter((c) => c && !c.includes(',')).sort((a, b) => a.localeCompare(b, 'tr'))
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const cityMap = { '/dil-okullari': cityList((dil as any).schools), '/universiteler': cityList((data as any).universities), '/yaz-okullari': cityList((yaz as any).schools), '/lise-staj': [] as string[] }

const html = read('home.html')
  .replace('<!--UNIS-->', () => cards)
  .replace('<!--CITIES-->', () => esc(JSON.stringify(cityMap)))
  .replace('<!--CITYOPTS-->', () => cityMap['/dil-okullari'].map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join(''))
  .replace('<div class="steps reveal">', '<div class="steps reveal"><i class="stepline" aria-hidden="true"></i>')

const [ust, alt] = html.split('<!--HIKAYE-->')

/* Maliyet bandı: hesaplayıcıyla aynı formülden örnek rakamlar */
const UNIS = uniOzetleri(), DILLER = dilOzetleri()
const ORNEKLER: [string, string, string, number][] = [
  ["Londra'da lisans", 'ilk yıl', '/maliyet?sv=l&konum=londra', uniHesapla(UNIS, { seviye: 'Bachelor', konum: 'londra', uniSlug: '', yil: 3, tarz: 'orta' }).toplam],
  ['Foundation', 'Londra dışı, 1 yıl', '/maliyet?sv=f&konum=diger', uniHesapla(UNIS, { seviye: 'Foundation Year', konum: 'diger', uniSlug: '', yil: 1, tarz: 'orta' }).toplam],
  ['Yüksek lisans', 'Londra dışı, 1 yıl', '/maliyet?sv=y&konum=diger', uniHesapla(UNIS, { seviye: 'Master', konum: 'diger', uniSlug: '', yil: 1, tarz: 'orta' }).toplam],
  ['Dil okulu', "Londra'da 12 hafta", '/maliyet?tur=dil&sehir=Londra&hafta=12', dilHesapla(DILLER, { sehir: 'Londra', okulSlug: '', hafta: 12, konak: 'aile' }).toplam],
]
const ok = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
const maliyetBandi = (kur: number | null) => `<section class="mband" aria-labelledby="mband-h"><div class="wrap"><div class="mband-in">
  <div class="mband-txt"><span class="mband-eb">Maliyet hesaplayıcı</span><h2 id="mband-h">İngiltere&#39;de okumak ne kadar tutar?</h2><p>Okul ücreti, konaklama, vize ve uçak dahil${kur ? ', TL karşılığıyla' : ''}. Kendi planını 30 saniyede hesapla.</p><a class="mband-btn" href="/maliyet">Hesaplamaya başla ${ok}</a></div>
  <ul class="mband-ornek">${ORNEKLER.map(([ad, alt, href, t]) => `<li><a href="${href}"><span class="mo-ad">${ad}</span><span class="mo-alt">${alt}</span><b>${sterlin(t)}</b>${kur ? `<span class="mo-tl">≈ ${lira(t * kur)}</span>` : ''}</a></li>`).join('')}</ul>
</div></div></section>`

export default async function Home() {
  const t = await takipci()
  const kur = await sterlinKuru()
  return (
    <>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: top }} />
      <JsonLd data={sss(sssHtml(html))} />
      <main id="icerik" tabIndex={-1}>
        <div className="parca" dangerouslySetInnerHTML={{ __html: ust.replace('<!--MALIYET-->', () => maliyetBandi(kur)) }} />
        <section className="sec hk-band"><div className="wrap">
          <div className="head"><h2>Öğrencilerimiz</h2><p>Instagram hikâyelerimizden: kabuller, yola çıkışlar ve Londra&apos;da öğrenci hayatı. Dokun, izle.</p></div>
          <Hikayeler takipciMetni={t ? kisa(t) : null} />
        </div></section>
        <div className="parca" dangerouslySetInnerHTML={{ __html: alt }} />
      </main>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: foot }} />
    </>
  )
}
