'use client'
import { useEffect, useRef } from 'react'

/** Seçili filtreleri adres çubuğuyla eşitler; böylece filtreli liste paylaşılabilir (?sehir=Londra,Oxford). */
export default function useUrlList(key: string, value: string[], set: (v: string[]) => void) {
  const ready = useRef(false)
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get(key)
    if (v) set(v.split(','))
    // yalnızca ilk açılışta okunur
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (!ready.current) { ready.current = true; return }
    const u = new URL(window.location.href)
    if (value.length) u.searchParams.set(key, value.join(',')); else u.searchParams.delete(key)
    window.history.replaceState(window.history.state, '', u)
  }, [key, value])
}
