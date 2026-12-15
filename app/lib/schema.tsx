/**
 * Google için yapısal veri (schema.org JSON-LD).
 * Yalnızca sitede gerçekten yazan bilgiler kullanılır; puan/yorum verisi bilerek eklenmedi.
 */
export const SITE = 'https://www.alazedu.com'
const KURUM = `${SITE}/#kurum`
const TEL = '+447749849668'

export function JsonLd({ data }: { data: object }) {
  // "<" kaçırılır: içerikteki bir metin script etiketini kapatamaz.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

/** Her sayfada: kurum, İstanbul ofisi ve site. */
export const kurum = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': KURUM,
      name: 'AlazEdu',
      url: SITE,
      description: "İngiltere'de üniversite, dil okulu, yaz okulu ve lise staj programları için yurtdışı eğitim danışmanlığı.",
      telephone: TEL,
      areaServed: ['TR', 'GB'],
      founder: { '@type': 'Person', name: 'Enes', alumniOf: { '@type': 'CollegeOrUniversity', name: 'Birkbeck, University of London' } },
      contactPoint: { '@type': 'ContactPoint', telephone: TEL, contactType: 'customer service', availableLanguage: ['Turkish', 'English'] },
      sameAs: ['https://instagram.com/enesalazedu', 'https://tiktok.com/@enesalazedu', 'https://www.youtube.com/@enesalazedu'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#istanbul`,
      name: 'AlazEdu İstanbul Ofisi',
      url: `${SITE}/hakkimizda`,
      image: `${SITE}/img/ogrenci-danismanlik.jpg`,
      telephone: TEL,
      parentOrganization: { '@id': KURUM },
      address: { '@type': 'PostalAddress', streetAddress: 'Gümüşsuyu, Mete Cd. No:20', postalCode: '34437', addressLocality: 'Beyoğlu', addressRegion: 'İstanbul', addressCountry: 'TR' },
    },
    { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'AlazEdu', url: SITE, inLanguage: 'tr-TR', publisher: { '@id': KURUM } },
  ],
}

/** Sayfa yolu: Ana Sayfa > ... */
export const yol = (adimlar: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Ana Sayfa', '/'] as [string, string], ...adimlar].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + (p === '/' ? '' : p) })),
})

/** Sık sorulan sorular (metin düz yazı olmalı). */
export const sss = (qa: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

/** HTML'deki <details><summary> soru-cevaplarını düz metne çevirir. */
export function sssHtml(html: string): [string, string][] {
  const temiz = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
  return Array.from(html.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<span[^>]*>[^<]*<\/span><\/summary>\s*<div class="a">([\s\S]*?)<\/div>\s*<\/details>/g)).map((m) => [temiz(m[1]), temiz(m[2])])
}

export const makale = (o: { baslik: string; aciklama: string; yol: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: o.baslik,
  description: o.aciklama,
  inLanguage: 'tr-TR',
  mainEntityOfPage: SITE + o.yol,
  image: `${SITE}/img/ogrenci-londra.jpg`,
  author: { '@type': 'Organization', name: 'AlazEdu', url: SITE },
  publisher: { '@id': KURUM },
})
