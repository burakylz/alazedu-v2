'use client'
import { useEffect, useRef, useState } from 'react'

type F = { isim: string; telefon: string; email: string; grade: string; level: string; topic: string; note: string }
const init: F = { isim: '', telefon: '', email: '', grade: '', level: '', topic: '', note: '' }

const grades = ['Lise 9. sınıf', 'Lise 10. sınıf', 'Lise 11. sınıf', 'Lise 12. sınıf', 'Lise mezunu', 'Üniversite öğrencisi', 'Üniversite mezunu', 'Diğer']
const levels = ['Başlangıç', 'Orta', 'İleri', 'IELTS / sınav puanım var', 'Emin değilim']
const topics = ['Üniversite (Lisans)', 'Yüksek Lisans', 'Dil Okulu', 'Yaz Okulu', 'Lise Staj / Kariyer', 'Burs danışmanlığı', 'Vize', 'Genel bilgi']
const KONU: Record<string, string> = { 'dil-okulu': 'Dil Okulu', 'yaz-okulu': 'Yaz Okulu', 'lise-staj': 'Lise Staj / Kariyer', universite: 'Üniversite (Lisans)' }

export default function ConsultForm() {
  const [f, setF] = useState<F>(init)
  const [st, setSt] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const [er, setEr] = useState<{ isim?: string; iletisim?: string }>({})
  const [picked, setPicked] = useState('')
  const [msg, setMsg] = useState('')
  const tuzak = useRef<HTMLInputElement>(null)
  const okRef = useRef<HTMLDivElement>(null)
  const set = (k: keyof F, v: string) => {
    setF((s) => ({ ...s, [k]: v }))
    if (k === 'isim') setEr((x) => ({ ...x, isim: undefined }))
    if (k === 'telefon' || k === 'email') setEr((x) => ({ ...x, iletisim: undefined }))
  }

  // Okul ya da arama sayfasından gelen seçimler forma taşınır.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const topic = KONU[q.get('konu') || '']
    if (topic) setF((s) => ({ ...s, topic }))
    setPicked([q.get('okul'), q.get('sehir'), q.get('sure'), q.get('tarih')].filter(Boolean).join(' · ').slice(0, 200))
  }, [])
  useEffect(() => { if (st === 'ok') okRef.current?.focus() }, [st])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const n: typeof er = {}
    if (!f.isim.trim()) n.isim = 'Adını ve soyadını yaz.'
    if (!f.telefon.trim() && !f.email.trim()) n.iletisim = 'Sana ulaşabilmemiz için telefon veya e-posta yaz.'
    else if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) n.iletisim = 'E-posta adresin hatalı görünüyor.'
    else if (f.telefon.trim()) {
      const r = f.telefon.replace(/\D/g, '').length
      if (r < 7 || r > 15) n.iletisim = 'Telefon numaran hatalı görünüyor.'
    }
    setEr(n)
    if (n.isim || n.iletisim) { document.getElementById(n.isim ? 'cf-isim' : 'cf-telefon')?.focus(); return }
    setSt('sending')
    setMsg('')
    try {
      const mesaj = `Sınıf/durum: ${f.grade || '-'} · İngilizce: ${f.level || '-'}${picked ? ' · Seçim: ' + picked : ''}${f.note ? ' · Not: ' + f.note : ''}`
      const r = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isim: f.isim, telefon: f.telefon, email: f.email, program: f.topic, mesaj, cf_ek: tuzak.current?.value || '' }),
        signal: AbortSignal.timeout(15000),
      })
      if (!r.ok) setMsg((await r.json().catch(() => null))?.error || '')
      setSt(r.ok ? 'ok' : 'err')
    } catch { setSt('err') }
  }

  if (st === 'ok') {
    return (
      <div ref={okRef} tabIndex={-1} role="status" className="cform" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, marginBottom: 8 }}>Talebin bize ulaştı!</h2>
        <p style={{ color: 'var(--mut)', maxWidth: 460, margin: '0 auto 20px' }}>Danışmanlarımız en kısa sürede seninle iletişime geçecek. Acele bir durumda WhatsApp’tan da yazabilirsin.</p>
        <a className="btn-gold" href="https://wa.me/447749849668" target="_blank" rel="noreferrer">WhatsApp’tan Yaz</a>
      </div>
    )
  }

  const sel = (id: keyof F, label: string, opts: string[], full = false) => (
    <div className={full ? 'full' : ''}>
      <label htmlFor={`cf-${id}`}>{label}</label>
      <select id={`cf-${id}`} name={id} value={f[id]} onChange={(e) => set(id, e.target.value)}>
        <option value="">Seç…</option>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="cform">
      <div aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }}>
        <input ref={tuzak} name="cf_ek" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {picked && <div className="picked">Seçimin: <b>{picked}</b></div>}
      <div className="g">
        <div className="full">
          <label htmlFor="cf-isim">Ad Soyad <span style={{ color: 'var(--mut2)', fontWeight: 500 }}>(zorunlu)</span></label>
          <input id="cf-isim" name="name" autoComplete="name" required maxLength={80} value={f.isim} onChange={(e) => set('isim', e.target.value)} placeholder="Adın ve soyadın…" aria-invalid={!!er.isim} aria-describedby={er.isim ? 'cf-e1' : undefined} />
          {er.isim && <p className="er" id="cf-e1" role="alert">{er.isim}</p>}
        </div>
        <div>
          <label htmlFor="cf-telefon">Telefon</label>
          <input id="cf-telefon" name="tel" type="tel" autoComplete="tel" maxLength={25} value={f.telefon} onChange={(e) => set('telefon', e.target.value)} placeholder="+90 5…" aria-invalid={!!er.iletisim} aria-describedby={er.iletisim ? 'cf-e2' : undefined} />
        </div>
        <div>
          <label htmlFor="cf-email">E-posta</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" maxLength={120} spellCheck={false} value={f.email} onChange={(e) => set('email', e.target.value)} placeholder="ornek@mail.com…" aria-invalid={!!er.iletisim} aria-describedby={er.iletisim ? 'cf-e2' : undefined} />
        </div>
        {er.iletisim && <p className="er full" id="cf-e2" role="alert" style={{ marginTop: -10 }}>{er.iletisim}</p>}
        {sel('grade', 'Kaçıncı sınıftasın / durumun?', grades)}
        {sel('level', 'İngilizce seviyen', levels)}
        {sel('topic', 'Ne ile ilgili danışmanlık istiyorsun?', topics, true)}
        <div className="full">
          <label htmlFor="cf-note">Eklemek istediğin not <span style={{ color: 'var(--mut2)', fontWeight: 500 }}>(isteğe bağlı)</span></label>
          <textarea id="cf-note" name="note" maxLength={1000} value={f.note} onChange={(e) => set('note', e.target.value)} placeholder="Hedeflerin, sormak istediklerin…" />
        </div>
      </div>
      {st === 'err' && <p className="alert" role="alert">{msg || 'Talebin şu anda gönderilemedi.'} Yazdıkların duruyor; tekrar dene ya da <a href="https://wa.me/447749849668" target="_blank" rel="noreferrer">WhatsApp’tan yaz</a>.</p>}
      <button className="btn-gold sub" type="submit" disabled={st === 'sending'}>{st === 'sending' ? 'Gönderiliyor…' : 'Danışmanlık Talebi Gönder'}</button>
      <p style={{ color: 'var(--mut2)', fontSize: 13, marginTop: 12, textAlign: 'center' }}>Bilgilerin yalnızca danışmanlık için kullanılır; talebin danışman ekibimize iletilir. Ayrıntılar: <a href="/gizlilik" style={{ textDecoration: 'underline' }}>Gizlilik ve KVKK metni</a>.</p>
    </form>
  )
}
