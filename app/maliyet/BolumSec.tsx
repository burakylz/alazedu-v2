'use client'
import { useEffect, useId, useRef, useState } from 'react'
import { sade, aramaParcalari, eslesir, type Bolum } from './bolum'
import { sterlin, type Seviye, type Konum } from './hesap'

/** Aranabilir bölüm seçimi. Üniversite seçiliyse o okulun bölümleri bir kez yüklenip tarayıcıda süzülür;
    seçili değilse yazdıkça bölgedeki tüm üniversitelerde aranır. */
export default function BolumSec({ seviye, konum, uniSlug, deger, degis }: {
  seviye: Seviye; konum: Konum; uniSlug: string; deger: Bolum | null; degis: (b: Bolum | null) => void
}) {
  const id = useId()
  const [metin, setMetin] = useState(deger?.ad ?? '')
  const [acik, setAcik] = useState(false)
  const [aktif, setAktif] = useState(-1)
  const [liste, setListe] = useState<Bolum[]>([])
  const [okulListesi, setOkulListesi] = useState<Bolum[] | null>(null)
  const [yukleniyor, setYukleniyor] = useState(false)
  const kutu = useRef<HTMLDivElement>(null)

  // Seçim dışarıdan gelirse (paylaşılan bağlantı) kutuya yaz
  useEffect(() => { if (deger) setMetin(deger.ad) }, [deger])

  // Üniversite seçiliyse bölümlerini bir kez al
  useEffect(() => {
    setOkulListesi(null)
    if (!uniSlug) return
    const c = new AbortController()
    fetch(`/api/bolumler?sv=${encodeURIComponent(seviye)}&uni=${encodeURIComponent(uniSlug)}`, { signal: c.signal })
      .then(r => r.json()).then(j => setOkulListesi(j.sonuc || [])).catch(() => {})
    return () => c.abort()
  }, [seviye, uniSlug])

  // Yazdıkça sonuçları güncelle
  useEffect(() => {
    if (!acik) return
    const s = metin.trim()
    if (uniSlug) {
      if (!okulListesi) return
      const p = aramaParcalari(s)
      setListe(s && p.length ? okulListesi.filter(b => eslesir(sade(b.ad), p)) : okulListesi)
      return
    }
    if (s.length < 2) { setListe([]); return }
    const c = new AbortController()
    const t = setTimeout(() => {
      setYukleniyor(true)
      fetch(`/api/bolumler?sv=${encodeURIComponent(seviye)}&konum=${konum}&q=${encodeURIComponent(s)}`, { signal: c.signal })
        .then(r => r.json()).then(j => { setListe(j.sonuc || []); setYukleniyor(false) }).catch(() => {})
    }, 200)
    return () => { clearTimeout(t); c.abort() }
  }, [metin, acik, uniSlug, okulListesi, seviye, konum])

  // Dışarı tıklanınca kapat
  useEffect(() => {
    const f = (e: PointerEvent) => { if (kutu.current && !kutu.current.contains(e.target as Node)) setAcik(false) }
    document.addEventListener('pointerdown', f)
    return () => document.removeEventListener('pointerdown', f)
  }, [])

  function sec(b: Bolum) { degis(b); setMetin(b.ad); setAcik(false); setAktif(-1) }
  function temizle() { degis(null); setMetin(''); setAktif(-1) }

  function tus(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAcik(true); setAktif(a => Math.min(a + 1, liste.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAktif(a => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && acik && aktif >= 0 && liste[aktif]) { e.preventDefault(); sec(liste[aktif]) }
    else if (e.key === 'Escape') { setAcik(false); setAktif(-1) }
  }

  const gosterilen = liste.slice(0, 60)
  const bos = acik && !yukleniyor && (uniSlug ? okulListesi !== null : metin.trim().length >= 2) && gosterilen.length === 0
  const ipucu = !uniSlug && acik && metin.trim().length < 2

  return (
    <div className="hes-alan bolum" ref={kutu}>
      <label htmlFor={`${id}-g`}>Bölüm <span>(isteğe bağlı)</span></label>
      <div className="bolum-kutu">
        <input
          id={`${id}-g`} type="text" role="combobox" autoComplete="off" spellCheck={false}
          aria-expanded={acik && gosterilen.length > 0} aria-controls={`${id}-l`} aria-autocomplete="list"
          aria-activedescendant={aktif >= 0 ? `${id}-o${aktif}` : undefined}
          placeholder={uniSlug ? 'Bölüm ara ya da listeden seç' : 'Örn. psikoloji, hukuk, bilgisayar…'}
          value={metin}
          onChange={e => { setMetin(e.target.value); setAcik(true); setAktif(-1); if (deger) degis(null) }}
          onFocus={() => setAcik(true)}
          onKeyDown={tus}
        />
        {metin && <button type="button" className="bolum-sil" onClick={temizle} aria-label="Bölümü temizle">×</button>}
      </div>
      {acik && gosterilen.length > 0 && (
        <ul id={`${id}-l`} role="listbox" className="bolum-liste">
          {gosterilen.map((b, i) => (
            <li key={b.ad} id={`${id}-o${i}`} role="option" aria-selected={i === aktif}
              onPointerDown={e => e.preventDefault()} onClick={() => sec(b)} onMouseEnter={() => setAktif(i)}>
              <span>{b.ad}{!uniSlug && <small>{b.okul} üniversitede</small>}</span>
              <b>{b.ucret[0] === b.ucret[2] ? sterlin(b.ucret[1]) : `${sterlin(b.ucret[0])} – ${sterlin(b.ucret[2])}`}</b>
            </li>
          ))}
        </ul>
      )}
      {bos && <p className="bolum-bilgi">Bu aramayla bölüm bulamadık. Başka bir kelime dene ya da boş bırak.</p>}
      {ipucu && <p className="bolum-bilgi">Türkçe ya da İngilizce yazabilirsin. Önce üniversite seçersen o okulun bölümleri listelenir.</p>}
    </div>
  )
}
