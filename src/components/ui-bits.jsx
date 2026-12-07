import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { iconOf } from '@/lib/site'

export const ease = [0.16, 1, 0.3, 1]

export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay }}>
      {children}
    </M>
  )
}

// Splits a line into words that rise in one after another. Words wrapped in *stars* are set in the serif italic.
export function SplitText({ text, className, delay = 0, stagger = 0.06 }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((w, i) => {
        const serif = w.startsWith('*')
        const clean = w.replace(/\*/g, '')
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <motion.span className={`inline-block ${serif ? 'serif pr-[0.06em]' : ''}`}
              initial={{ y: '110%' }} animate={{ y: 0 }}
              transition={{ duration: 1.1, ease, delay: delay + i * stagger }}>
              {clean}
            </motion.span>
            {i < words.length - 1 && ' '}
          </span>
        )
      })}
    </span>
  )
}

export function CountUp({ to, suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: setV })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}

export function AppIcon({ project, size = 56, className = '' }) {
  const src = iconOf(project.slug)
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden bg-white ring-1 ring-white/10 ${className}`}
      style={{ width: size, height: size, borderRadius: size * 0.235 }}>
      {src
        ? <img src={src} alt="" loading="lazy" className={`size-full ${src.endsWith('.svg') ? 'object-contain p-[12%]' : 'object-cover'}`} />
        : <span className="font-semibold text-ink">{project.name[0]}</span>}
    </span>
  )
}

export function StoreButtons({ project, size = 'md' }) {
  const h = size === 'lg' ? 'h-14 px-5' : 'h-12 px-4'
  return (
    <div className="flex flex-wrap gap-3">
      {project.appStore && (
        <a href={project.appStore} target="_blank" rel="noreferrer"
          className={`group inline-flex items-center gap-3 rounded-2xl bg-fg text-ink ${h} transition hover:-translate-y-0.5 hover:bg-white`}>
          <AppleLogo className="size-6" />
          <span className="text-left leading-none"><span className="block text-[10px] opacity-60">Download on the</span><span className="text-[17px] font-semibold tracking-tight">App Store</span></span>
        </a>
      )}
      {project.googlePlay && (
        <a href={project.googlePlay} target="_blank" rel="noreferrer"
          className={`group inline-flex items-center gap-3 rounded-2xl border border-line-2 bg-white/[.03] ${h} transition hover:-translate-y-0.5 hover:border-white/40`}>
          <PlayLogo className="size-6" />
          <span className="text-left leading-none"><span className="block text-[10px] text-muted">Get it on</span><span className="text-[17px] font-semibold tracking-tight">Google Play</span></span>
        </a>
      )}
    </div>
  )
}

export const AppleLogo = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.23-.02 2.01-1.12 2.77-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28z"/></svg>
)
export const PlayLogo = (p) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path fill="#00d7fe" d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.7-9.7z"/>
    <path fill="#ffce00" d="m16.5 15.3-3.2-3.3 3.2-3.3 3.9 2.2c1.1.6 1.1 1.6 0 2.2z"/>
    <path fill="#ff3a44" d="M16.5 15.3 13.3 12l-9.7 9.7c.4.4 1 .4 1.7 0z"/>
    <path fill="#00f076" d="M16.5 8.7 5.3 2.3c-.7-.4-1.3-.4-1.7 0l9.7 9.7z"/>
  </svg>
)

export function ArrowLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2 ${className}`}>
      <span>{children}</span>
      <span className="relative grid size-8 place-items-center overflow-hidden rounded-full border border-line-2 transition group-hover:border-volt group-hover:bg-volt group-hover:text-ink">
        <span className="transition-transform duration-500 group-hover:translate-x-6">→</span>
        <span className="absolute -translate-x-6 transition-transform duration-500 group-hover:translate-x-0">→</span>
      </span>
    </Link>
  )
}
