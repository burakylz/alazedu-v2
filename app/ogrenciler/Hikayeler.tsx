'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { HIKAYELER, INSTAGRAM } from './veri'

const N = HIKAYELER.length
const src = (no: number, k = '') => `/img/ogrenciler/${no}${k}.jpg`

/** Instagram öne çıkanları gibi: yuvarlak daireler, tıklayınca tam ekran hikâye. */
export default function Hikayeler({ takipciMetni, baslik = true }: { takipciMetni?: string | null; baslik?: boolean }) {
  const [i, setI] = useState<number | null>(null)
  const [dur, setDur] = useState(false)
  const acan = useRef<HTMLElement | null>(null)
  const kapatBtn = useRef<HTMLButtonElement>(null)
  const bas = useRef<{ x: number; t: number } | null>(null)

  const kapat = useCallback(() => { setI(null); acan.current?.focus() }, [])
  const ileri = useCallback(() => setI((x) => (x === null ? null : x + 1 < N ? x + 1 : null)), [])
  const geri = useCallback(() => setI((x) => (x === null ? null : Math.max(0, x - 1))), [])

  useEffect(() => {
    if (i === null) return
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') kapat()
      else if (e.key === 'ArrowRight') ileri()
      else if (e.key === 'ArrowLeft') geri()
    }
    const html = document.documentElement
    const eski = html.style.overflow
    html.style.overflow = 'hidden'
    document.addEventListener('keydown', k)
    // Sonraki fotoğrafı önceden yükle
    if (i + 1 < N) new Image().src = src(HIKAYELER[i + 1].no)
    return () => { document.removeEventListener('keydown', k); html.style.overflow = eski }
  }, [i, kapat, ileri, geri])
  const acik = i !== null
  useEffect(() => { if (acik) kapatBtn.current?.focus(); else acan.current?.focus() }, [acik])

  const h = i === null ? null : HIKAYELER[i]

  return (
    <div className="hk">
      {baslik && (
        <div className="hk-bas">
          <a className="hk-hesap" href={INSTAGRAM} target="_blank" rel="noopener">
            <span className="hk-ring"><span>A</span></span>
            <span><b>@enesalazedu</b><small>{takipciMetni ? `Instagram’da ${takipciMetni} takipçi` : 'Instagram’da bizi takip et'}</small></span>
          </a>
          <a className="btn-gold hk-takip" href={INSTAGRAM} target="_blank" rel="noopener">Takip Et</a>
        </div>
      )}
      <ul className="hk-liste" aria-label="Öğrencilerimizin hikâyeleri">
        {HIKAYELER.map((x, n) => (
          <li key={x.no}>
            <button type="button" onClick={(e) => { acan.current = e.currentTarget; setDur(false); setI(n) }} aria-label={`Hikâyeyi aç: ${x.yazi}`}>
              <span className="hk-ring"><img src={src(x.no, '-k')} alt="" width={120} height={120} loading="lazy" decoding="async" /></span>
              <span className="hk-et">{x.etiket}</span>
            </button>
          </li>
        ))}
      </ul>

      {h && i !== null && (
        <div className="hk-ekran" role="dialog" aria-modal="true" aria-label="Öğrencilerimiz" data-lenis-prevent onClick={(e) => { if (e.target === e.currentTarget) kapat() }}>
          <div
            className="hk-kart"
            onPointerDown={(e) => { bas.current = { x: e.clientX, t: Date.now() }; setDur(true) }}
            onPointerCancel={() => { bas.current = null; setDur(false) }}
            onPointerUp={(e) => {
              setDur(false)
              const b = bas.current; bas.current = null
              if (!b || (e.target as Element).closest('a,button')) return
              const dx = e.clientX - b.x
              if (Math.abs(dx) > 50) return dx < 0 ? ileri() : geri()
              if (Date.now() - b.t > 400) return // basılı tutup bırakma: sadece duraklatır
              const r = e.currentTarget.getBoundingClientRect()
              ;(e.clientX - r.left < r.width / 3 ? geri : ileri)()
            }}
          >
            <div className="hk-bar" aria-hidden="true">
              {HIKAYELER.map((x, n) => (
                <span key={x.no}><i className={n < i ? 'dolu' : n === i ? 'akan' : ''} style={n === i ? { animationPlayState: dur ? 'paused' : 'running' } : undefined} onAnimationEnd={n === i ? ileri : undefined} /></span>
              ))}
            </div>
            <div className="hk-ust">
              <span className="hk-ring sm"><span>A</span></span><b>enesalazedu</b>
              <button ref={kapatBtn} type="button" className="hk-kapat" onClick={kapat} aria-label="Kapat">
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <img key={h.no} className="hk-foto" src={src(h.no)} alt={h.yazi} draggable={false} />
            <div className="hk-alt">
              <p>{h.yazi}</p>
              <a href="/randevu" className="btn-gold">Sen de başla: Randevu Al</a>
            </div>
            <button type="button" className="hk-ok sol" onClick={geri} aria-label="Önceki" disabled={i === 0}>‹</button>
            <button type="button" className="hk-ok sag" onClick={ileri} aria-label="Sonraki">›</button>
            <p className="sr" aria-live="polite">{`${i + 1} / ${N}: ${h.yazi}`}</p>
          </div>
        </div>
      )}
    </div>
  )
}
