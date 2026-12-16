'use client'
import { useEffect, useId, useRef, useState } from 'react'

export type Secenek = { anahtar: string; ad: string; alt?: string; sag?: string }

/** Aranabilir seçim kutusu (combobox). Arama ve veri dışarıda; bu bileşen görünüş ve klavye/erişilebilirlik işini yapar. */
export default function AramaKutu({ etiket, placeholder, metin, metinDegis, secenekler, secili, sec, temizle, baslik, mesaj, yukleniyor, acilinca }: {
  etiket: string
  placeholder: string
  metin: string
  metinDegis: (m: string) => void
  secenekler: Secenek[]
  secili: string | null
  sec: (anahtar: string) => void
  temizle: () => void
  baslik?: string          // listenin üstündeki küçük başlık (ör. "42 üniversite")
  mesaj?: string | null    // liste boşken gösterilecek bilgi
  yukleniyor?: boolean
  acilinca?: () => void
}) {
  const id = useId()
  const [acik, setAcik] = useState(false)
  const [aktif, setAktif] = useState(-1)
  const kutu = useRef<HTMLDivElement>(null)
  const liste = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const f = (e: PointerEvent) => { if (kutu.current && !kutu.current.contains(e.target as Node)) setAcik(false) }
    document.addEventListener('pointerdown', f)
    return () => document.removeEventListener('pointerdown', f)
  }, [])

  // Klavyeyle gezilen satır görünür kalsın
  useEffect(() => { if (aktif >= 0) liste.current?.querySelector(`[data-i="${aktif}"]`)?.scrollIntoView({ block: 'nearest' }) }, [aktif])

  function ac() { if (!acik) { setAcik(true); acilinca?.() } }
  function secim(i: number) { const s = secenekler[i]; if (!s) return; sec(s.anahtar); setAcik(false); setAktif(-1) }

  function tus(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') { e.preventDefault(); ac(); setAktif(a => Math.min(a + 1, secenekler.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAktif(a => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && acik && aktif >= 0) { e.preventDefault(); secim(aktif) }
    else if (e.key === 'Escape') { setAcik(false); setAktif(-1) }
  }

  const listeAcik = acik && (secenekler.length > 0 || !!mesaj || !!yukleniyor)

  return (
    <div className="hes-alan arama" ref={kutu}>
      <label htmlFor={`${id}-g`}>{etiket} <span>(isteğe bağlı)</span></label>
      <div className="arama-kutu" data-secili={!!secili}>
        <svg className="arama-ikon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input
          id={`${id}-g`} type="text" role="combobox" autoComplete="off" spellCheck={false}
          aria-expanded={listeAcik} aria-controls={`${id}-l`} aria-autocomplete="list"
          aria-activedescendant={acik && aktif >= 0 ? `${id}-o${aktif}` : undefined}
          placeholder={placeholder} value={metin}
          onChange={e => { metinDegis(e.target.value); ac(); setAktif(-1) }}
          onFocus={e => { ac(); if (secili) e.target.select() }}
          onClick={ac}
          onKeyDown={tus}
        />
        {metin && <button type="button" className="arama-sil" onClick={() => { temizle(); setAktif(-1) }} aria-label={`${etiket} seçimini temizle`}>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>}
      </div>
      {listeAcik && (
        <div className="arama-panel">
          {baslik && secenekler.length > 0 && <div className="arama-baslik" aria-hidden="true">{baslik}</div>}
          {secenekler.length > 0 && (
            <ul id={`${id}-l`} role="listbox" aria-label={etiket} className="arama-liste" ref={liste}>
              {secenekler.map((s, i) => (
                <li key={s.anahtar} id={`${id}-o${i}`} data-i={i} role="option" aria-selected={s.anahtar === secili}
                  data-aktif={i === aktif} onPointerDown={e => e.preventDefault()} onClick={() => secim(i)} onMouseMove={() => aktif !== i && setAktif(i)}>
                  <span className="arama-ad">{s.ad}{s.alt && <small>{s.alt}</small>}</span>
                  {s.sag && <span className="arama-sag">{s.sag}</span>}
                </li>
              ))}
            </ul>
          )}
          {secenekler.length === 0 && <p className="arama-mesaj" role="status">{yukleniyor ? 'Aranıyor…' : mesaj}</p>}
        </div>
      )}
    </div>
  )
}
