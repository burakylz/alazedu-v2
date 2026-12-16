import { ImageResponse } from 'next/og'
import { readFile } from 'fs/promises'
import path from 'path'

// Site linki Instagram DM, WhatsApp vb. yerlerde paylaşılınca görünen önizleme resmi.
export const alt = "AlazEdu: İngiltere'de okuduk, sıra sende."
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const foto = await readFile(path.join(process.cwd(), 'public', 'img', 'ogrenci-londra.jpg'))
  const src = `data:image/jpeg;base64,${foto.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0a1a33', color: '#fff' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 56px 56px 72px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: 12, background: '#ffc629', color: '#0a1a33', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>A</div>
            <div style={{ display: 'flex', fontSize: 40 }}>
              <span>Alaz</span>
              <span style={{ color: '#ffc629' }}>Edu</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 84, lineHeight: 1.02, letterSpacing: -2 }}>
            <span>İngiltere'de okuduk,</span>
            <span style={{ color: '#ffc629' }}>sıra sende.</span>
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: '#c3cfe1' }}>Üniversite · Dil okulu · Yaz okulu · Lise staj</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={420} height={630} style={{ objectFit: 'cover' }} alt="" />
      </div>
    ),
    size,
  )
}
