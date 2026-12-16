import type { Metadata } from 'next'
import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import { JsonLd, yol, sss, SITE } from '../lib/schema'
import Hesaplayici from './Hesaplayici'
import { uniOzetleri, dilOzetleri, sterlinKuru } from './veri'
import { uniHesapla, dilHesapla, sterlin, ihsHesapla, OGRENCI_VIZESI, IHS_YILLIK, YASAM_AYLIK } from './hesap'
import './maliyet.css'

export const metadata: Metadata = {
  title: "İngiltere'de Okumanın Maliyeti: Hesaplayıcı",
  description: "İngiltere'de üniversite ya da dil okulu yaklaşık ne tutar? Okul ücreti, konaklama, yaşam gideri, vize ve sağlık ücretini birkaç seçimle hesapla; TL karşılığını ve vize için gereken parayı gör.",
  alternates: { canonical: `${SITE}/maliyet` },
}
const nav = fs.readFileSync(path.join(process.cwd(), 'app', 'partials.html'), 'utf8').split('<!--SPLIT-->')

export default async function MaliyetSayfasi() {
  const unis = uniOzetleri(); const diller = dilOzetleri(); const kur = await sterlinKuru()
  const lon = uniHesapla(unis, { seviye: 'Bachelor', konum: 'londra', uniSlug: '', yil: 3, tarz: 'orta' })
  const dis = uniHesapla(unis, { seviye: 'Bachelor', konum: 'diger', uniSlug: '', yil: 3, tarz: 'orta' })
  const yl = uniHesapla(unis, { seviye: 'Master', konum: 'diger', uniSlug: '', yil: 1, tarz: 'orta' })
  const dil = dilHesapla(diller, { sehir: 'Londra', okulSlug: '', hafta: 12, konak: 'aile' })

  const SSS: [string, string][] = [
    ["İngiltere'de üniversite okumak yılda ne kadar tutar?", `Lisans için ilk yıl, okul ücreti ve yaşam gideriyle birlikte Londra'da ortalama ${sterlin(lon.toplam)}, Londra dışında ortalama ${sterlin(dis.toplam)} civarındadır. Okul ücreti üniversiteye ve bölüme göre çok değişir; hesaplayıcıda kendi seçimine göre görebilirsin.`],
    ["İngiltere'de yüksek lisans ne kadar tutar?", `Yüksek lisans çoğunlukla 1 yıldır. Londra dışında okul ücreti, 12 aylık yaşam gideri, vize ve sağlık ücretiyle birlikte ortalama ${sterlin(yl.toplam)} civarındadır.`],
    ["Londra'da 3 aylık dil okulu ne kadar?", `Londra'da 12 haftalık genel İngilizce kursu, aile yanı konaklama, harcamalar, vize ve uçakla birlikte ortalama ${sterlin(dil.toplam)} civarındadır.`],
    ['Öğrenci vizesi ve sağlık ücreti ne kadar?', `Öğrenci vizesi başvuru ücreti ${sterlin(OGRENCI_VIZESI)}, sağlık ek ücreti (IHS) yıllık ${sterlin(IHS_YILLIK)}. IHS vizenin tüm süresi için başvuruda birlikte ödenir; vize, 12 aydan uzun kurslarda kurs bitiminden sonra 4 ay fazla verilir. Örneğin 3 yıllık lisans için vize 3 yıl 4 ay olur ve IHS ${sterlin(ihsHesapla(36))} tutar.`],
    ['Vize için bankada ne kadar para göstermek gerekir?', `Ödenmemiş ilk yıl okul ücretine ek olarak 9 aylık yaşam parası gösterilir: ayda Londra'da ${sterlin(YASAM_AYLIK.londra)}, Londra dışında ${sterlin(YASAM_AYLIK.diger)}. Para başvurudan önce en az 28 gün hesapta durmalıdır.`],
  ]

  return (
    <>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav[0] }} />
      <JsonLd data={yol([['Maliyet hesaplayıcı', '/maliyet']])} />
      <JsonLd data={sss(SSS)} />
      <main id="icerik" tabIndex={-1}>
        <section className="sec hes-top"><div className="wrap">
          <div className="eyebrow">Maliyet hesaplayıcı</div>
          <h1>İngiltere&apos;de okumak yaklaşık ne tutar?</h1>
          <p className="lead">Programını ve şehrini seç; okul ücreti, konaklama, yaşam gideri, vize ve uçak dahil tahmini toplamı{kur ? ' TL karşılığıyla' : ''} gör. Okul ücretleri sitemizdeki {unis.length} üniversite ve {diller.length} dil okulunun listelerinden geliyor.</p>
        </div></section>
        <section className="sec hes-sec"><div className="wrap">
          <Hesaplayici unis={unis} diller={diller} kur={kur} />
        </div></section>
        <section className="sec hes-sss"><div className="wrap">
          <h2>Sık sorulanlar</h2>
          <div className="hes-sss-liste">
            {SSS.map(([s, c]) => <details key={s}><summary>{s}</summary><p>{c}</p></details>)}
          </div>
          <p className="hes-alt">Yaz okulu ya da lise staj mı düşünüyorsun? Bu programlar konaklama dahil paket fiyatla satılıyor: <Link href="/yaz-okullari">yaz okulları</Link> ve <Link href="/lise-staj">lise staj programları</Link> sayfalarında fiyatları görebilirsin.</p>
        </div></section>
      </main>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: nav[1] }} />
    </>
  )
}
