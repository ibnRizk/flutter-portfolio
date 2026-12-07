import Lenis from 'lenis'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { site } from '@/lib/site'
import { ease } from './ui-bits'

let lenis
export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (!el) return false
  lenis ? lenis.scrollTo(el, { offset: -20, duration: 1.4 }) : el.scrollIntoView({ behavior: 'smooth' })
  return true
}

const LINKS = [['work', 'Work'], ['apps', 'All apps'], ['about', 'About'], ['contact', 'Contact']]

function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const { scrollY } = useScroll()
  const nav = useNavigate()
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 400 && !open)
    setSolid(y > 40)
  })

  const go = (id) => {
    setOpen(false)
    if (pathname === '/' && scrollToId(id)) return
    nav(`/#${id}`)
  }

  return (
    <>
      <motion.header animate={{ y: hidden ? -110 : 0 }} transition={{ duration: 0.5, ease }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
        <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-full py-2 pl-2 pr-2 transition-all duration-500 ${solid || open ? 'border border-line bg-ink/70 backdrop-blur-xl' : 'border border-transparent'}`}>
          <Link to="/" onClick={() => { setOpen(false); if (pathname === '/') lenis?.scrollTo(0) }} className="flex items-center gap-3 pl-1">
            <span className="grid size-10 place-items-center rounded-full bg-volt text-[13px] font-bold tracking-tight text-ink">ME</span>
            <span className="hidden text-[15px] font-medium tracking-tight sm:block">Mohamed Ezzat</span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map(([id, label]) => (
              <button key={id} onClick={() => go(id)} className="rounded-full px-4 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-fg">{label}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="mr-2 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted lg:flex">
              <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-volt/70" /><span className="relative size-2 rounded-full bg-volt" /></span>
              Open to work
            </span>
            <button onClick={() => go('contact')} className="btn btn-volt hidden h-10 sm:inline-flex">Let&apos;s talk</button>
            <button onClick={() => setOpen(o => !o)} aria-label="Menu" className="grid size-10 place-items-center rounded-full border border-line-2 md:hidden">
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-px w-4 bg-fg transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px w-4 bg-fg transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink/95 px-6 pb-10 backdrop-blur-xl md:hidden">
            {LINKS.map(([id, label], i) => (
              <motion.button key={id} onClick={() => go(id)}
                initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * i, ease, duration: 0.7 }}
                className="display border-b border-line py-4 text-left text-5xl">{label}</motion.button>
            ))}
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-volt mt-8 justify-center">Message on WhatsApp</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Mohamed Ezzat. Designed and built with care.</p>
        <div className="flex flex-wrap gap-6">
          <a className="hover:text-fg" href={`mailto:${site.email}`}>Email</a>
          <a className="hover:text-fg" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-fg" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="hover:text-fg" href={site.cv} target="_blank" rel="noreferrer">CV</a>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.1 })
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenis = undefined }
  }, [])

  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => scrollToId(hash.slice(1)), 120)
      return () => clearTimeout(t)
    }
    lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <div className="grain" aria-hidden />
      <Nav />
      <main><Outlet /></main>
      <Footer />
    </>
  )
}
