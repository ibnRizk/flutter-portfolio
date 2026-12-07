import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Reveal, ease } from './ui-bits'

const BASE = import.meta.env.BASE_URL
const screenUrl = (slug, file) => `${BASE}apps/${slug}/${file}`

// A phone frame; the screen swaps with a slide-and-blur whenever `src` changes.
export function Phone({ src, alt = '', className = '', width = 300 }) {
  return (
    <div className={`relative rounded-[3.1rem] bg-gradient-to-b from-[#3a3f47] via-[#1b1e23] to-[#0b0c0f] p-[10px] shadow-[0_60px_140px_-30px_rgba(0,0,0,.9),inset_0_1px_0_rgba(255,255,255,.25)] ${className}`}
      style={{ width }}>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-white" style={{ aspectRatio: '720 / 1475' }}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img key={src} src={src} alt={alt}
            initial={{ y: '12%', opacity: 0, filter: 'blur(8px)', scale: 1.04 }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)', scale: 1 }}
            exit={{ y: '-8%', opacity: 0, filter: 'blur(8px)', scale: 0.98 }}
            transition={{ duration: 0.8, ease }}
            className="absolute inset-0 size-full object-cover object-top" />
        </AnimatePresence>
        <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.18),transparent_35%)]" />
      </div>
      <span className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-l bg-[#2a2e35]" />
      <span className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r bg-[#2a2e35]" />
    </div>
  )
}

function Chip({ chip, accent, className, delay }) {
  return (
    <motion.div className={`absolute z-20 ${className}`}
      initial={{ opacity: 0, scale: 0.6, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay }}>
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/75 py-2.5 pl-2.5 pr-4 shadow-2xl backdrop-blur-xl">
        <span className="grid size-9 place-items-center rounded-xl text-sm font-bold text-ink" style={{ background: accent }}>{chip.icon}</span>
        <span className="leading-tight">
          <span className="block text-sm font-medium">{chip.text}</span>
          <span className="block text-xs text-muted">{chip.sub}</span>
        </span>
      </motion.div>
    </motion.div>
  )
}

// Hero visual: a phone that cycles through the app's screens, with floating UI chips and a rotating ring.
export function ShowcaseHero({ project }) {
  const { steps, chips } = project.showcase
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % steps.length), 2800)
    return () => clearInterval(t)
  }, [steps.length])

  return (
    <div className="relative grid h-[600px] place-items-center md:h-[680px]">
      <div className="absolute size-[460px] rounded-full blur-[120px]" style={{ background: project.accent, opacity: 0.32 }} />
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute size-[520px] rounded-full border border-dashed border-white/10 md:size-[600px]">
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: project.accent, boxShadow: `0 0 24px ${project.accent}` }} />
      </motion.div>
      <div className="absolute size-[380px] rounded-full border border-white/5 md:size-[440px]" />

      <motion.div initial={{ y: 120, opacity: 0, rotate: -6 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ duration: 1.4, ease, delay: 0.2 }}>
        <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <Phone src={screenUrl(project.slug, steps[i].screen)} alt={`${project.name}: ${steps[i].title}`} width={270} />
        </motion.div>
      </motion.div>

      {chips[0] && <Chip chip={chips[0]} accent={project.accent} delay={0.9} className="left-0 top-[18%] md:-left-4" />}
      {chips[1] && <Chip chip={chips[1]} accent={project.accent} delay={1.15} className="right-0 top-[44%] md:-right-2" />}
      {chips[2] && <Chip chip={chips[2]} accent={project.accent} delay={1.4} className="bottom-[10%] left-[4%]" />}

      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-1.5">
        {steps.map((_, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`Screen ${k + 1}`}
            className="h-1.5 rounded-full transition-all duration-500"
            style={{ width: k === i ? 28 : 8, background: k === i ? project.accent : 'rgba(255,255,255,.2)' }} />
        ))}
      </div>
    </div>
  )
}

// Scroll-driven walkthrough: the phone stays pinned while each step takes over.
export function ScrollStory({ project }) {
  const { steps } = project.showcase
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useMotionValueEvent(scrollYProgress, 'change', p => setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length)))))
  const step = steps[active]

  return (
    <section ref={ref} className="relative" style={{ height: `${steps.length * 85 + 30}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10 transition-colors duration-700" style={{ background: `radial-gradient(50% 60% at 30% 50%, ${project.accent}22, transparent 70%)` }} />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-6 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div className="relative flex justify-center">
            <AnimatePresence mode="popLayout">
              <motion.span key={active} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -60 }} transition={{ duration: 0.7, ease }}
                className="display pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-[26rem] leading-none text-transparent md:block"
                style={{ WebkitTextStroke: `1px ${project.accent}66` }}>
                {String(active + 1).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <Phone src={screenUrl(project.slug, step.screen)} alt={`${project.name}: ${step.title}`} width={250} className="z-10 max-md:!w-[170px]" />
          </div>

          <div>
            <p className="eyebrow">How it works</p>
            {/* Mobile: only the active step. */}
            <div className="mt-6 md:hidden">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease }}>
                  <p className="font-mono text-xs" style={{ color: project.accent }}>{String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</p>
                  <h3 className="display mt-2 text-3xl">{step.title}</h3>
                  <p className="mt-3 text-muted">{step.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Desktop: the full list, with the active step opened. */}
            <div className="relative mt-10 hidden pl-8 md:block">
              <div className="absolute bottom-0 left-0 top-0 w-px bg-line" />
              <motion.div className="absolute left-0 top-0 w-px origin-top" style={{ scaleY: bar, height: '100%', background: project.accent }} />
              {steps.map((s, k) => (
                <div key={s.title} className="py-4">
                  <div className={`flex items-baseline gap-4 transition-all duration-500 ${k === active ? 'opacity-100' : 'opacity-35'}`}>
                    <span className="font-mono text-sm" style={{ color: k === active ? project.accent : undefined }}>{String(k + 1).padStart(2, '0')}</span>
                    <h3 className={`font-semibold tracking-tight transition-all duration-500 ${k === active ? 'text-4xl' : 'text-2xl'}`}>{s.title}</h3>
                  </div>
                  <motion.div initial={false} animate={{ height: k === active ? 'auto' : 0, opacity: k === active ? 1 : 0 }} transition={{ duration: 0.6, ease }} className="overflow-hidden">
                    <p className="max-w-md pl-10 pt-3 text-lg text-muted">{s.text}</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// A tilted, endlessly scrolling wall of the app's screens.
export function ScreenWall({ project }) {
  const files = project.showcase.steps.map(s => s.screen)
  const row = [...files, ...files, ...files]
  return (
    <section className="overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal><p className="eyebrow">Screens</p></Reveal>
        <Reveal as="h2" className="display mt-5 text-5xl md:text-7xl">Every screen, <span className="serif" style={{ color: project.accent }}>shipped.</span></Reveal>
      </div>
      <div className="mt-16 [perspective:1400px]">
        <div className="space-y-6 [transform:rotateX(14deg)_rotateZ(-4deg)_scale(1.1)]">
          {[0, 1].map(r => (
            <div key={r} className={`marquee ${r ? 'reverse' : ''}`} style={{ '--speed': '45s' }}>
              {[...row, ...row].map((f, k) => (
                <img key={k} src={screenUrl(project.slug, f)} alt="" loading="lazy"
                  className="mr-6 h-[380px] w-auto object-cover object-top rounded-[1.8rem] border border-white/10 shadow-2xl md:h-[460px]" style={{ aspectRatio: '720 / 1475' }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
