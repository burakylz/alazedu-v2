'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  SEVIYE, sterlin, lira, uniHesapla, dilHesapla, uygunUniler, YASAM_AYLIK, VIZE_FON_AY,
  type UniOzet, type DilOzet, type Seviye, type Konum, type Tarz,
} from './hesap'
import type { Bolum } from './bolum'
import BolumSec from './BolumSec'

const RENK = ['#ffc629', '#7fb3ff', '#5fd0a5', '#f08a5d', '#c9a7ff', '#9aa6b8']
const SV_KISA: Record<string, Seviye> = { f: 'Foundation Year', l: 'Bachelor', y: 'Master' }
const SV_KOD: Record<Seviye, string> = { 'Foundation Year': 'f', Bachelor: 'l', Master: 'y' }

function Secim<T extends string>({ ad, secenekler, deger, degis }: { ad: string; secenekler: [T, string][]; deger: T; degis: (v: T) => void }) {
  return (
    <fieldset className="hes-alan">
      <legend>{ad}</legend>
      <div className="hes-seg">
        {secenekler.map(([v, e]) => <button key={v} type="button" aria-pressed={deger === v} onClick={() => degis(v)}>{e}</button>)}
      </div>
    </fieldset>
  )
}

export default function Hesaplayici({ unis, diller, kur }: { unis: UniOzet[]; diller: DilOzet[]; kur: number | null }) {
  const [hazir, setHazir] = useState(false)
  const [kaynak, setKaynak] = useState('')
  const [tur, setTur] = useState<'uni' | 'dil'>('uni')
  // Üniversite
  const [seviye, setSeviye] = useState<Seviye>('Bachelor')
  const [konum, setKonum] = useState<Konum>('londra')
  const [uniSlug, setUniSlug] = useState('')
  const [yil, setYil] = useState(3)
  const [tarz, setTarz] = useState<Tarz>('orta')
  const [bolum, setBolum] = useState<Bolum | null>(null)
  // Dil okulu
  const [sehir, setSehir] = useState('Londra')
  const [okulSlug, setOkulSlug] = useState('')
  const [hafta, setHafta] = useState(12)
  const [konak, setKonak] = useState<'aile' | 'yurt'>('aile')
  const [kopyalandi, setKopyalandi] = useState(false)

  // Bağlantıdaki seçimleri yükle (paylaşılan hesaplar ve ana sayfadaki örnekler için)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const k = (q.get('k') || '').replace(/[^a-z0-9ğüşıöç_-]/gi, '').slice(0, 40); if (k) setKaynak(k)
    if (q.get('tur') === 'dil') setTur('dil')
    const sv = SV_KISA[q.get('sv') || '']; if (sv) setSeviye(sv)
    if (q.get('konum') === 'diger') setKonum('diger')
    const u = unis.find(x => x.slug === q.get('uni')); if (u) { setUniSlug(u.slug); setKonum(u.londra ? 'londra' : 'diger') }
    if (q.get('yil') === '4') setYil(4)
    const t = q.get('tarz'); if (t === 'ekonomik' || t === 'rahat') setTarz(t)
    const s = q.get('sehir'); if (s && diller.some(d => d.sehir === s)) setSehir(s)
    const ok = diller.find(d => d.slug === q.get('okul')); if (ok) { setSehir(ok.sehir); setOkulSlug(ok.slug) }
    const h = Number(q.get('hafta')); if (h >= 2 && h <= 48) setHafta(Math.round(h))
    if (q.get('konak') === 'yurt') setKonak('yurt')
    const bAd = q.get('bolum')
    if (bAd && sv) {
      const p = new URLSearchParams({ sv, konum: u ? (u.londra ? 'londra' : 'diger') : q.get('konum') === 'diger' ? 'diger' : 'londra', ad: bAd })
      if (u) p.set('uni', u.slug)
      fetch(`/api/bolumler?${p}`).then(r => r.json()).then(j => { if (j.sonuc?.[0]) setBolum(j.sonuc[0]) }).catch(() => {})
    }
    setHazir(true)
  }, [unis, diller])

  const uygun = useMemo(() => uygunUniler(unis, seviye, konum), [unis, seviye, konum])
  const sehirler = useMemo(() => [...new Set(diller.map(d => d.sehir))].sort((a, b) => a.localeCompare(b, 'tr')), [diller])
  const sehirOkullari = diller.filter(d => d.sehir === sehir)

  const sonuc = useMemo(() => tur === 'uni'
    ? uniHesapla(unis, { seviye, konum, uniSlug, yil, tarz, bolum })
    : dilHesapla(diller, { sehir, okulSlug, hafta, konak }),
  [tur, unis, diller, seviye, konum, uniSlug, yil, tarz, bolum, sehir, okulSlug, hafta, konak])

  // Seçimleri adres çubuğuna yaz: bağlantı paylaşılınca aynı hesap açılır
  const sorgu = useMemo(() => {
    const p = new URLSearchParams()
    if (tur === 'uni') {
      p.set('sv', SV_KOD[seviye]); p.set('konum', konum)
      if (uniSlug) p.set('uni', uniSlug)
      if (bolum) p.set('bolum', bolum.ad)
      if (seviye === 'Bachelor' && yil === 4) p.set('yil', '4')
      if (tarz !== 'orta') p.set('tarz', tarz)
    } else {
      p.set('tur', 'dil'); p.set('sehir', sehir); p.set('hafta', String(hafta))
      if (okulSlug) p.set('okul', okulSlug)
      if (konak === 'yurt') p.set('konak', 'yurt')
    }
    return p.toString()
  }, [tur, seviye, konum, uniSlug, yil, tarz, bolum, sehir, hafta, okulSlug, konak])
  useEffect(() => {
    if (!hazir) return
    const p = new URLSearchParams(sorgu); if (kaynak) p.set('k', kaynak)
    window.history.replaceState(null, '', `${window.location.pathname}?${p.toString()}`)
  }, [hazir, sorgu, kaynak])

  const paylasimUrl = `https://www.alazedu.com/maliyet?${sorgu}`
  const tl = kur ? ` (yaklaşık ${lira(sonuc.toplam * kur)})` : ''
  const mesaj = `Merhaba, sitenizdeki maliyet hesaplayıcıdan geliyorum${kaynak ? ` (${kaynak})` : ''}. Planım: ${sonuc.ozet}. Tahmini toplam ${sterlin(sonuc.toplam)}${tl} çıktı. Bu planı konuşabilir miyiz?\n${paylasimUrl}`
  const aileMesaji = `İngiltere planım: ${sonuc.ozet}. Tahmini ${tur === 'uni' ? 'ilk yıl' : 'toplam'} ${sterlin(sonuc.toplam)}${tl}. Ayrıntılar: ${paylasimUrl}`

  async function kopyala() {
    try { await navigator.clipboard.writeText(paylasimUrl); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2500) } catch { /* izin yoksa sessiz geç */ }
  }

  return (
    <div className="hes">
      <div className="hes-form">
        <Secim ad="Ne okumak istiyorsun?" deger={tur} degis={setTur} secenekler={[['uni', 'Üniversite'], ['dil', 'Dil okulu']]} />
        {tur === 'uni' ? (<>
          <Secim ad="Seviye" deger={seviye} degis={v => { setSeviye(v); setUniSlug(''); setBolum(null) }} secenekler={SEVIYE} />
          {seviye === 'Bachelor' && <Secim ad="Süre" deger={String(yil) as '3' | '4'} degis={v => setYil(Number(v))} secenekler={[['3', '3 yıl'], ['4', '4 yıl (İskoçya ya da staj yılı)']]} />}
          <Secim ad="Nerede?" deger={konum} degis={v => { setKonum(v); setUniSlug(''); setBolum(null) }} secenekler={[['londra', 'Londra'], ['diger', 'Londra dışı']]} />
          <div className="hes-alan">
            <label htmlFor="hes-uni">Üniversite <span>(isteğe bağlı)</span></label>
            <select id="hes-uni" value={uniSlug} onChange={e => { setUniSlug(e.target.value); setBolum(null) }}>
              <option value="">Henüz bilmiyorum, ortalama göster</option>
              {uygun.map(u => <option key={u.slug} value={u.slug}>{u.ad}{konum === 'diger' ? ` · ${u.sehir}` : ''}</option>)}
            </select>
          </div>
          <BolumSec key={`${seviye}-${konum}-${uniSlug}`} seviye={seviye} konum={konum} uniSlug={uniSlug} deger={bolum} degis={setBolum} />
          <div>
            <Secim ad="Yaşam tarzı" deger={tarz} degis={setTarz} secenekler={[['ekonomik', 'Ekonomik'], ['orta', 'Orta'], ['rahat', 'Rahat']]} />
            <p className="hes-ipucu">Ekonomik: paylaşımlı ev, evde yemek. Rahat: tek kişilik stüdyo, sık dışarıda yemek ve gezi.</p>
          </div>
        </>) : (<>
          <div className="hes-alan">
            <label htmlFor="hes-sehir">Şehir</label>
            <select id="hes-sehir" value={sehir} onChange={e => { setSehir(e.target.value); setOkulSlug('') }}>
              {sehirler.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="hes-alan">
            <label htmlFor="hes-dil">Okul <span>(isteğe bağlı)</span></label>
            <select id="hes-dil" value={okulSlug} onChange={e => setOkulSlug(e.target.value)}>
              <option value="">Henüz bilmiyorum, ortalama göster</option>
              {sehirOkullari.map(d => <option key={d.slug} value={d.slug}>{d.ad} · haftalık {sterlin(d.haftalik)}</option>)}
            </select>
          </div>
          <div className="hes-alan">
            <label htmlFor="hes-hafta">Süre: <b>{hafta} hafta</b>{hafta >= 4 && <span> (yaklaşık {Math.round(hafta / 4.3)} ay)</span>}</label>
            <input id="hes-hafta" type="range" min={2} max={48} step={1} value={hafta} onChange={e => setHafta(Number(e.target.value))} />
            <div className="hes-hizli" role="group" aria-label="Hazır süreler">
              {[4, 8, 12, 24, 36].map(h => <button key={h} type="button" aria-pressed={hafta === h} onClick={() => setHafta(h)}>{h} hafta</button>)}
            </div>
          </div>
          <Secim ad="Konaklama" deger={konak} degis={setKonak} secenekler={[['aile', 'Aile yanı'], ['yurt', 'Öğrenci yurdu']]} />
        </>)}
      </div>

      <div className="hes-sonuc">
        <div aria-live="polite">
          <div className="hes-etiket">{tur === 'uni' ? 'Tahmini ilk yıl' : 'Tahmini toplam'}</div>
          <div className="hes-toplam">{sterlin(sonuc.toplam)}</div>
          {kur && <div className="hes-tl">≈ {lira(sonuc.toplam * kur)} <span>· 1 £ = {kur.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺, güncel kur</span></div>}
          <div className="hes-aralik">Seçimlerine göre {sterlin(sonuc.aralik[0])} – {sterlin(sonuc.aralik[1])} arası</div>
        </div>
        <div className="hes-bar" aria-hidden="true">
          {sonuc.kalemler.map((k, i) => <span key={k.ad} style={{ flexGrow: k.tutar, background: RENK[i % RENK.length] }} />)}
        </div>
        <ul className="hes-kalem">
          {sonuc.kalemler.map((k, i) => (
            <li key={k.ad}><i style={{ background: RENK[i % RENK.length] }} aria-hidden="true" /><span>{k.ad}{k.not && <small>{k.not}</small>}</span><b>{sterlin(k.tutar)}</b></li>
          ))}
        </ul>
        {sonuc.tum && <div className="hes-tum"><span>Tüm program ({yil} yıl)</span><b>{sterlin(sonuc.tum)}</b></div>}
        <a className="hes-wa" href={`https://wa.me/447749849668?text=${encodeURIComponent(mesaj)}`} target="_blank" rel="noopener">Bu planı WhatsApp&apos;tan konuşalım</a>
        <div className="hes-paylas">
          <a href={`https://wa.me/?text=${encodeURIComponent(aileMesaji)}`} target="_blank" rel="noopener">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            Ailene gönder
          </a>
          <button type="button" onClick={kopyala} data-ok={kopyalandi} aria-live="polite">
            {kopyalandi
              ? <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              : <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>}
            {kopyalandi ? 'Kopyalandı' : 'Linki kopyala'}
          </button>
          <Link href="/randevu">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
            Randevu al
          </Link>
        </div>
      </div>

      <div className="hes-ek">
        {sonuc.vizeFonu !== null && (
          <div className="hes-kutu hes-fon">
            <h2>Vize için bankada göstermen gereken para</h2>
            <p className="hes-fon-tutar">{sterlin(sonuc.vizeFonu)}{kur && <span> ≈ {lira(sonuc.vizeFonu * kur)}</span>}</p>
            <p>Ödenmemiş ilk yıl okul ücreti + {VIZE_FON_AY} aylık yaşam parası (ayda {sterlin(YASAM_AYLIK[konum])}, {konum === 'londra' ? 'Londra' : 'Londra dışı'}). Bu para başvurudan önce en az 28 gün boyunca hesapta durmalı; öğrencinin ya da anne-babanın hesabı olabilir.</p>
          </div>
        )}
        <div className="hes-kutu">
          <h2>Ne zaman ne ödersin?</h2>
          <ol className="hes-takvim">
            {sonuc.takvim.map(a => (
              <li key={a.ne}><span className="hes-zaman">{a.zaman}</span><span className="hes-ne">{a.ne}{a.not && <small>{a.not}</small>}</span><b>{sterlin(a.tutar)}</b></li>
            ))}
          </ol>
        </div>
        <p className="hes-not">Rakamlar yaklaşıktır. Okul ücretleri sitemizdeki güncel listelerden, vize ve sağlık ücretleri Aralık 2026 rakamlarından gelir; konaklama ve harcamalar ortalama tahmindir. Burs ve indirimler dahil değildir. Kesin tutarı görüşmede birlikte netleştiririz.</p>
      </div>
    </div>
  )
}
