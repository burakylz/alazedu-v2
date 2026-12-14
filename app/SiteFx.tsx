'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function ScrollSync() {
  useLenis(ScrollTrigger.update)
  return null
}

/** Sitenin tüm hareket ve menü davranışı. İçerik JS olmadan da tam görünür. */
export default function SiteFx() {
  const pathname = usePathname()
  const lenisRef = useRef<LenisRef>(null)

  // Lenis'i tek sürücü olarak GSAP saati yürütür.
  useEffect(() => {
    const tick = (t: number) => lenisRef.current?.lenis?.raf(t * 1000)
    const onPop = () => lenisRef.current?.lenis?.reset()
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.addEventListener('popstate', onPop)
    return () => { gsap.ticker.remove(tick); window.removeEventListener('popstate', onPop) }
  }, [])

  // Menü, video ve imleç ışığı: tek dinleyiciyle.
  useEffect(() => {
    const setMenu = (open: boolean) => {
      document.querySelector('nav')?.classList.toggle('open', open)
      document.querySelector('[data-navtoggle]')?.setAttribute('aria-expanded', String(open))
    }
    const isOpen = () => !!document.querySelector('nav.open')
    const click = (e: MouseEvent) => {
      const t = e.target as Element
      if (t.closest('[data-navtoggle]')) { setMenu(!isOpen()); return }
      if (isOpen() && !t.closest('.navlinks')) setMenu(false)
      const yt = t.closest<HTMLElement>('[data-yt]')
      if (yt) {
        const f = document.createElement('iframe')
        f.src = `https://www.youtube-nocookie.com/embed/${yt.dataset.yt}?autoplay=1&rel=0&playsinline=1`
        f.title = 'Sussex Üniversitesi kampüs turu'
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
        f.className = 'ytframe'
        yt.replaceWith(f)
        f.focus()
      }
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen()) { setMenu(false); document.querySelector<HTMLElement>('[data-navtoggle]')?.focus() }
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const c = (e.target as Element).closest?.<HTMLElement>('.pcard,.q')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`)
      c.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`)
    }
    const fill = (e: Event) => {
      const t = e.target as HTMLSelectElement
      const f = t.closest<HTMLFormElement>('[data-finder]')
      if (!f || t.id !== 'fp') return
      const list: string[] = JSON.parse(f.dataset.cities || '{}')[t.value] || []
      const c = f.querySelector<HTMLSelectElement>('#fc')!
      c.replaceChildren(new Option(list.length ? 'Tüm şehirler' : 'Londra', ''), ...list.map((x) => new Option(x, x)))
      c.disabled = !list.length
    }
    const find = (e: Event) => {
      const f = (e.target as Element).closest<HTMLFormElement>('[data-finder]')
      if (!f) return
      e.preventDefault()
      const city = f.querySelector<HTMLSelectElement>('#fc')!.value
      window.location.assign(f.querySelector<HTMLSelectElement>('#fp')!.value + (city ? '?sehir=' + encodeURIComponent(city) : ''))
    }
    document.addEventListener('change', fill)
    document.addEventListener('submit', find)
    document.addEventListener('click', click)
    document.addEventListener('keydown', key)
    document.addEventListener('pointermove', move, { passive: true })
    return () => {
      document.removeEventListener('change', fill)
      document.removeEventListener('submit', find)
      document.removeEventListener('click', click)
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointermove', move)
    }
  }, [])

  // Sayfa değişince: aktif menü öğesi ve Instagram bileşeni.
  useEffect(() => {
    document.querySelector('nav')?.classList.remove('open')
    document.querySelectorAll<HTMLAnchorElement>('.navlinks a').forEach((a) => {
      const h = a.getAttribute('href') || ''
      const on = h === '/' ? pathname === '/' : pathname.startsWith(h)
      a.classList.toggle('active', on)
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current')
    })
    const w = document.querySelector('behold-widget')
    if (!w) return
    const io = new IntersectionObserver((es) => {
      if (!es.some((x) => x.isIntersecting)) return
      io.disconnect()
      if (document.querySelector('script[data-behold]')) return
      const s = document.createElement('script')
      s.type = 'module'; s.src = 'https://w.behold.so/widget.js'; s.dataset.behold = ''
      document.head.append(s)
    }, { rootMargin: '600px' })
    io.observe(w)
    return () => io.disconnect()
  }, [pathname])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Kaydırınca beliren bloklar: yalnızca ekranın altında kalanlar gizlenir, ilk boyamada titreme olmaz.
      const all = gsap.utils.toArray<HTMLElement>('main .sec .head, main .tiles > *, main .brows > *, main .expand > *, main .progs > *, main .why > *, main .steps > *, main .cities > *, main .ucards > *, main .quotes > *, main .faq > *, main .ctaband .box, main .aboutgrid > *')
      const els = all.filter((el) => el.getBoundingClientRect().top > window.innerHeight)
      gsap.set(els, { opacity: 0, y: 22, transition: 'none' })
      // IntersectionObserver: sayfa yüksekliği sonradan değişse de hiçbir blok gizli kalmaz.
      const io = new IntersectionObserver((es) => {
        const b = es.filter((e) => e.isIntersecting).map((e) => e.target)
        if (!b.length) return
        b.forEach((el) => io.unobserve(el))
        gsap.to(b, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, overwrite: true, clearProps: 'opacity,transform,transition' })
      }, { rootMargin: '0px 0px -6% 0px' })
      els.forEach((el) => io.observe(el))

      // Sayaçlar: gerçek sayı HTML'de hazır durur, ekrana girince sayar.
      gsap.utils.toArray<HTMLElement>('.statbar .s b').forEach((el) => {
        const m = (el.textContent || '').match(/^([\d.]+)(\+?)$/)
        if (!m || el.getBoundingClientRect().top < window.innerHeight) return
        const end = Number(m[1].replace(/\./g, '')); const o = { v: 0 }; const final = el.textContent
        ScrollTrigger.create({
          trigger: el, start: 'top 92%', once: true,
          onEnter: () => gsap.to(o, {
            v: end, duration: 1.3, ease: 'power3.out',
            onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('tr-TR') + m[2] },
            onComplete: () => { el.textContent = final },
          }),
        })
      })

      // Kurum şeridi kendi kendine değil, kaydırmayla akar.
      const track = document.querySelector('.marq .track')
      if (track) gsap.fromTo(track, { x: 0 }, { x: () => -Math.min(700, track.scrollWidth / 4), ease: 'none', scrollTrigger: { trigger: '.marq', start: 'top bottom', end: 'bottom top', scrub: true } })

      // 4 adım: ilerleme çizgisi.
      if (document.querySelector('.stepline')) gsap.fromTo('.stepline', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'top 35%', scrub: true } })
      return () => io.disconnect()
    })
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 921px)', () => {
      if (!document.querySelector('.xhero')) return
      const st = { trigger: '.xhero', start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.xhero .hbg', { yPercent: 14, ease: 'none', scrollTrigger: st })
      gsap.to('.xhero .pass', { y: -50, ease: 'none', scrollTrigger: st })
    })
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, { dependencies: [pathname], revertOnUpdate: true })

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, anchors: true, allowNestedScroll: true, stopInertiaOnNavigate: true, lerp: 0.12 }}>
      <ScrollSync />
    </ReactLenis>
  )
}
