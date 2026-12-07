import emailjs from '@emailjs/browser'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { featured, getProject, projects } from '@/data/projects'
import { downloadsNum, shotsOf, site, storeOf } from '@/lib/site'
import { AppIcon, ArrowLink, CountUp, Reveal, SplitText, ease } from '@/components/ui-bits'
import { scrollToId } from '@/components/Layout'
import photo from '@/assets/mohamed.webp'

const totalDownloads = projects.reduce((n, p) => n + downloadsNum(storeOf(p.slug).downloads), 0)
const topRating = Math.max(...projects.map(p => storeOf(p.slug).rating || 0))

/* ───────────────────────── Hero ───────────────────────── */

const HERO_APPS = ['dosy', 'mps-plus', 'al-kitab', 'masakeb', 'sajil', 'apm']

function PhoneFan() {
  const [i, setI] = useState(0)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 80, damping: 20 })
  const ry = useSpring(useTransform(mx, [-1, 1], [-10, 10]), { stiffness: 80, damping: 20 })

  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % HERO_APPS.length), 3200)
    const move = (e) => { mx.set(e.clientX / innerWidth * 2 - 1); my.set(e.clientY / innerHeight * 2 - 1) }
    addEventListener('pointermove', move)
    return () => { clearInterval(t); removeEventListener('pointermove', move) }
  }, [mx, my])

  const slots = [-1, 0, 1].map(o => HERO_APPS[(i + o + HERO_APPS.length) % HERO_APPS.length])
  const app = getProject(slots[1])

  return (
    <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1400 }} className="relative mx-auto h-[560px] w-full max-w-[520px] md:h-[640px]">
      <motion.div key={app.slug + 'glow'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}
        className="absolute left-1/2 top-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{ background: app.accent, opacity: 0.28 }} />
      {slots.map((slug, k) => {
        const shot = shotsOf(slug)[slug === 'lend-hands' ? 1 : 0]
        const pos = [
          { x: -150, y: 40, r: -9, s: 0.82, z: 1, o: 0.55 },
          { x: 0, y: 0, r: 0, s: 1, z: 3, o: 1 },
          { x: 150, y: 40, r: 9, s: 0.82, z: 2, o: 0.55 },
        ][k]
        return (
          <motion.div key={slug} layout
            initial={{ opacity: 0, y: 80, scale: 0.8 }}
            animate={{ opacity: pos.o, x: pos.x, y: pos.y, rotate: pos.r, scale: pos.s }}
            transition={{ duration: 1.1, ease }}
            style={{ zIndex: pos.z }}
            className="absolute left-1/2 top-1/2 -ml-[130px] -mt-[270px] h-[540px] w-[260px] overflow-hidden rounded-[2.4rem] border border-white/15 bg-surface shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)] md:-mt-[280px] md:h-[560px]">
            {shot && <img src={shot.url} alt="" className="size-full object-cover object-top" />}
            <div className="pointer-events-none absolute inset-0 rounded-[2.4rem] ring-1 ring-inset ring-white/10" />
          </motion.div>
        )
      })}
      <AnimatePresence mode="wait">
        <motion.div key={app.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, ease }}
          className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2">
          <Link to={`/work/${app.slug}`} className="flex items-center gap-3 rounded-full border border-line-2 bg-ink/80 py-1.5 pl-1.5 pr-4 text-sm backdrop-blur-xl transition hover:border-white/40">
            <AppIcon project={app} size={30} />
            <span className="font-medium">{app.name}</span>
            <span className="text-muted">{app.category}</span>
          </Link>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-36">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="absolute -top-40 right-[-10%] -z-10 size-[700px] rounded-full bg-volt/10 blur-[160px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease }}
            className="inline-flex items-center gap-3 rounded-full border border-line-2 bg-white/[.03] py-1.5 pl-1.5 pr-4 backdrop-blur">
            <img src={photo} alt={site.name} className="size-9 rounded-full object-cover object-top" />
            <span className="text-sm"><span className="font-medium">Hi, I&apos;m Mohamed</span><span className="text-muted"> · Flutter developer, {site.location}</span></span>
          </motion.div>
          <h1 className="display mt-7 text-[clamp(3.2rem,8.2vw,7.6rem)]">
            <SplitText text="I build apps" delay={0.15} /><br />
            <SplitText text="people *actually*" delay={0.3} className="text-gradient" /><br />
            <SplitText text="use" delay={0.45} /><motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, ease, duration: 0.8 }} className="ml-2 inline-block size-[0.18em] rounded-full bg-volt align-baseline" />
          </h1>
          <Reveal delay={0.7}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              {projects.length} production apps on the App Store and Google Play — marketplaces, logistics, education, healthcare and SaaS — built with Clean Architecture, Bloc and Firebase.
            </p>
          </Reveal>
          <Reveal delay={0.85} className="mt-10 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('work')} className="btn btn-volt">See the work <span>↓</span></button>
            <a href={site.cv} target="_blank" rel="noreferrer" className="btn btn-ghost">Download CV</a>
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease, delay: 0.3 }}>
          <PhoneFan />
        </motion.div>
      </div>

      <div className="mx-auto mt-20 max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-4">
          {[
            { to: projects.length, suffix: '', label: 'Apps shipped to the stores' },
            { to: Math.floor(totalDownloads / 1000), suffix: 'K+', label: 'Installs on Google Play' },
            { to: topRating, suffix: '★', label: 'Top store rating', decimals: 1 },
            { to: 2, suffix: '', label: 'Platforms, one codebase' },
          ].map((s, k) => (
            <div key={k} className={`bg-ink py-8 ${k % 2 ? 'pl-6' : ''} ${k ? 'md:pl-8' : ''}`}>
              <div className="display text-5xl md:text-6xl"><CountUp to={s.to} suffix={s.suffix} decimals={s.decimals} /></div>
              <p className="mt-3 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Marquee ───────────────────────── */

function AppMarquee() {
  const half = Math.ceil(projects.length / 2)
  const rows = [projects.slice(0, half), projects.slice(half)]
  return (
    <section className="edge-fade marquee-wrap space-y-4 py-24" aria-label="Apps">
      {rows.map((row, r) => (
        <div key={r} className={`marquee ${r ? 'reverse' : ''}`} style={{ '--speed': '70s' }}>
          {[...row, ...row].map((p, k) => (
            <Link key={k} to={`/work/${p.slug}`} tabIndex={k >= row.length ? -1 : 0}
              className="group mr-4 flex items-center gap-4 rounded-2xl border border-line bg-white/[.02] py-3 pl-3 pr-6 transition hover:border-white/25 hover:bg-white/[.05]">
              <AppIcon project={p} size={48} />
              <span>
                <span className="block font-medium tracking-tight">{p.name}</span>
                <span className="block text-sm text-muted">{p.category}</span>
              </span>
            </Link>
          ))}
        </div>
      ))}
    </section>
  )
}

/* ───────────────────────── Selected work ───────────────────────── */

function WorkCard({ project, index, total, progress }) {
  const st = storeOf(project.slug)
  const shots = shotsOf(project.slug).slice(0, 3)
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index) * 0.035])
  const dim = useTransform(progress, [index / total, (index + 1) / total], [0, 0.5])

  return (
    <div className="sticky h-[100svh] min-h-[680px]" style={{ top: 0 }}>
      <motion.div style={{ scale, top: `calc(5.5rem + ${index * 14}px)` }}
        className="relative mx-auto h-[calc(100svh-7.5rem)] min-h-[600px] max-w-7xl origin-top overflow-hidden rounded-[2.25rem] border border-line bg-ink-2 md:rounded-[3rem]">
        <div className="absolute inset-0" style={{ background: `radial-gradient(80% 70% at 85% 30%, ${project.accent}33, transparent 60%), radial-gradient(60% 60% at 0% 100%, ${project.accent}14, transparent 70%)` }} />
        <div className="relative grid h-full gap-8 p-7 md:grid-cols-[1fr_1.05fr] md:p-14">
          <div className="flex flex-col">
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[.14em] text-muted">
              <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              <span>{project.category}</span>
            </div>
            <div className="mt-8 flex items-center gap-4 md:mt-12">
              <AppIcon project={project} size={64} />
              <div className="flex flex-wrap gap-2 text-xs">
                {st.downloads && <span className="rounded-full border border-line-2 px-3 py-1.5">{st.downloads} installs</span>}
                {st.rating && <span className="rounded-full border border-line-2 px-3 py-1.5">{st.rating}★ rating</span>}
              </div>
            </div>
            <h3 className="display mt-6 text-5xl md:text-7xl lg:text-8xl">{project.name}</h3>
            <p className="serif mt-3 text-2xl text-fg/80 md:text-3xl">{project.tagline}</p>
            <p className="mt-6 max-w-md text-muted md:text-lg">{project.summary}</p>
            <ul className="mt-6 hidden space-y-2 text-sm md:block">
              {project.features.map(f => (
                <li key={f} className="flex items-center gap-3"><span className="size-1.5 rounded-full" style={{ background: project.accent }} />{f}</li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <ArrowLink to={`/work/${project.slug}`} className="text-lg font-medium">Open the app page</ArrowLink>
            </div>
          </div>
          <div className="relative hidden md:block">
            {shots.map((s, k) => (
              <motion.img key={s.src} src={s.url} alt="" loading="lazy"
                initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
                transition={{ duration: 1, ease, delay: 0.1 * k }}
                className="absolute top-1/2 w-[42%] rounded-[1.6rem] border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)]"
                style={{ left: `${[2, 29, 56][k]}%`, translate: `0 ${[-40, -55, -45][k]}%`, rotate: `${[-6, 0, 6][k]}deg`, zIndex: k === 1 ? 2 : 1 }} />
            ))}
          </div>
          {shots[0] && (
            <div className="relative -mx-7 -mb-7 flex h-56 gap-3 overflow-hidden px-7 md:hidden">
              {shots.map(s => <img key={s.src} src={s.url} alt="" loading="lazy" className="h-[300px] rounded-2xl border border-white/10 object-cover object-top" />)}
            </div>
          )}
        </div>
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
      </motion.div>
    </div>
  )
}

function SelectedWork() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const list = featured.map(getProject)
  return (
    <section id="work" className="px-4 md:px-6">
      <div className="mx-auto max-w-7xl px-2 pb-6 pt-10 md:pb-10">
        <Reveal><p className="eyebrow">Selected work</p></Reveal>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal as="h2" className="display max-w-3xl text-5xl md:text-7xl">Apps in the hands of <span className="serif text-volt">real</span> users.</Reveal>
          <Reveal delay={0.1}><p className="max-w-sm text-muted">Six products, from academy software with 50K+ installs to a Quran app rated 4.9 stars.</p></Reveal>
        </div>
      </div>
      <div ref={ref} className="relative">
        {list.map((p, i) => <WorkCard key={p.slug} project={p} index={i} total={list.length} progress={scrollYProgress} />)}
      </div>
    </section>
  )
}

/* ───────────────────────── All apps ───────────────────────── */

const GROUPS = {
  'Commerce': ['Marketplace', 'B2B Marketplace', 'E-commerce', 'Coupons'],
  'Education': ['Education', 'EdTech SaaS'],
  'Logistics & Mobility': ['Logistics', 'Logistics SaaS', 'Mobility', 'Car Rental'],
  'Services': ['Home Services', 'Laundry', 'PropTech SaaS', 'Charity'],
  'Health & Life': ['Healthcare', 'Islamic'],
}

function AppTile({ p }) {
  const st = storeOf(p.slug)
  const shot = shotsOf(p.slug)[p.slug === 'lend-hands' ? 1 : 0]
  return (
    <Link to={`/work/${p.slug}`} className="group relative block h-full overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 transition duration-500 hover:-translate-y-1 hover:border-white/20">
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(90% 90% at 50% 100%, ${p.accent}55, transparent 70%)`, opacity: 0.55 }} />
        {shot
          ? <img src={shot.url} alt="" loading="lazy" className="absolute left-1/2 top-8 w-[46%] -translate-x-1/2 rounded-2xl border border-white/10 shadow-2xl transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-4 group-hover:scale-[1.04]" />
          : <div className="absolute inset-0 grid place-items-center"><AppIcon project={p} size={96} /></div>}
      </div>
      <div className="relative flex items-center gap-4 border-t border-line bg-ink-2 p-5">
        <AppIcon project={p} size={48} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium tracking-tight">{p.name}</h3>
          <p className="truncate text-sm text-muted">{p.tagline}</p>
        </div>
        {st.downloads && <span className="shrink-0 font-mono text-xs text-muted">{st.downloads}</span>}
      </div>
    </Link>
  )
}

function AllApps() {
  const [group, setGroup] = useState('All')
  const list = useMemo(() => group === 'All' ? projects : projects.filter(p => GROUPS[group].includes(p.category)), [group])
  return (
    <section id="apps" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal><p className="eyebrow">The full index</p></Reveal>
      <div className="mt-6 flex flex-col gap-10">
        <Reveal as="h2" className="display text-5xl md:text-7xl">Every app, <span className="serif">one page each.</span></Reveal>
        <Reveal delay={0.1} className="flex flex-wrap gap-2">
          {['All', ...Object.keys(GROUPS)].map(g => {
            const n = g === 'All' ? projects.length : projects.filter(p => GROUPS[g].includes(p.category)).length
            return (
              <button key={g} onClick={() => setGroup(g)}
                className={`relative rounded-full px-4 py-2 text-sm transition ${group === g ? 'text-ink' : 'text-muted hover:text-fg'}`}>
                {group === g && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-volt" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />}
                <span className="relative">{g} <span className="opacity-50">{n}</span></span>
              </button>
            )
          })}
        </Reveal>
      </div>
      <motion.div layout className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map(p => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease }}>
              <AppTile p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

/* ───────────────────────── About ───────────────────────── */

const EXPERTISE = [
  ['Architecture that scales', 'Clean Architecture, SOLID and modular features, so the tenth screen is as easy to add as the first.'],
  ['State you can trust', 'Bloc and Cubit with predictable flows, local persistence with Hive and SQLite, and no surprise rebuilds.'],
  ['Maps and real time', 'Google Maps with marker clustering, live tracking and route handling for delivery and mobility apps.'],
  ['Payments and integrations', 'Online and multi-provider payments, Fawry, REST APIs, Firebase, push notifications and deep links.'],
  ['Shipped, not just built', 'App Store and Play Console releases, CI/CD and performance work until the UI holds 60 fps.'],
]
const TOOLS = ['Flutter', 'Dart', 'Bloc', 'Cubit', 'Provider', 'RxDart', 'Clean Architecture', 'Dio', 'REST APIs', 'Firebase', 'FCM', 'Google Maps', 'Hive', 'SQLite', 'Payments', 'Deep Linking', 'CI/CD', 'Git', 'Figma', 'Play Console', 'App Store Connect']

function Portrait() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 120, damping: 15 }), sry = useSpring(ry, { stiffness: 120, damping: 15 })
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12)
  }
  return (
    <motion.div ref={ref} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0) }}
      initial={{ opacity: 0, y: 60, clipPath: 'inset(30% 10% 30% 10% round 2rem)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.3, ease }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      className="group relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-line-2">
      <motion.img src={photo} alt={site.name} style={{ y, scale: 1.18 }} className="absolute inset-0 size-full object-cover object-top grayscale-[35%] transition duration-700 group-hover:grayscale-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
        <div>
          <p className="text-2xl font-semibold tracking-tight">{site.name}</p>
          <p className="text-sm text-muted">{site.role} · {site.location}</p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-volt px-3 py-1.5 text-xs font-medium text-ink">
          <span className="size-1.5 animate-pulse rounded-full bg-ink" />Available
        </span>
      </div>
    </motion.div>
  )
}

function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-32">
        <div className="grid items-end gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <Portrait />
          <div>
            <Reveal><p className="eyebrow">About</p></Reveal>
            <Reveal as="h2" className="display mt-8 text-4xl leading-[1.02] md:text-6xl">
              I&apos;m Mohamed, a Flutter developer who turns product ideas into <span className="serif text-volt">store-ready</span> apps for iOS and Android — and keeps them fast after launch.
            </Reveal>
            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-3">
              <a href={site.cv} target="_blank" rel="noreferrer" className="btn btn-volt">Download CV</a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">LinkedIn</a>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="panel rounded-[2rem] p-3">
            {EXPERTISE.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05}>
                <div className="group grid grid-cols-[3rem_1fr] gap-4 rounded-[1.4rem] p-5 transition hover:bg-white/[.03] md:grid-cols-[4rem_1fr_1.3fr] md:items-baseline md:p-6">
                  <span className="font-mono text-sm text-dim transition group-hover:text-volt">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-xl font-medium tracking-tight md:text-2xl">{t}</h3>
                  <p className="col-start-2 text-muted md:col-start-3">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid gap-4">
            <Reveal className="panel rounded-[2rem] p-8">
              <p className="eyebrow">Toolbox</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {TOOLS.map(t => <span key={t} className="rounded-full border border-line-2 px-3.5 py-1.5 text-sm text-fg/90 transition hover:border-volt hover:text-volt">{t}</span>)}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="relative overflow-hidden rounded-[2rem] bg-volt p-8 text-ink">
              <p className="font-mono text-xs uppercase tracking-[.14em] opacity-70">Most installed</p>
              <div className="mt-4 flex items-center gap-4">
                <AppIcon project={getProject('mps-plus')} size={56} />
                <div>
                  <p className="display text-5xl">{storeOf('mps-plus').downloads}</p>
                  <p className="text-sm opacity-70">installs of MPS+ on Google Play</p>
                </div>
              </div>
              <Link to="/work/mps-plus" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">See how it works →</Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phoneNumber: '', message: '' })
  const [state, setState] = useState({ status: 'idle', msg: '' })
  const [copied, setCopied] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return setState({ status: 'error', msg: 'Please add your name, email and a short message.' })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setState({ status: 'error', msg: 'That email address doesn’t look right.' })
    setState({ status: 'sending', msg: '' })
    try {
      await emailjs.send('service_atbux5r', 'template_4v5yani',
        { ...form, title: 'Portfolio contact', time: new Date().toLocaleString(), reply_to: form.email },
        { publicKey: 'AfDkeAEA6f1Z9Q1sL' })
      setForm({ name: '', email: '', phoneNumber: '', message: '' })
      setState({ status: 'sent', msg: 'Thanks! Your message is on its way.' })
    } catch {
      setState({ status: 'error', msg: 'The message didn’t send. Please email or WhatsApp me instead.' })
    }
  }
  const copy = () => { navigator.clipboard?.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800) }
  const field = 'w-full rounded-2xl border border-line-2 bg-white/[.02] px-5 py-4 text-fg placeholder:text-dim transition focus:border-volt focus:outline-none'

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div className="absolute bottom-[-30%] left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-volt/10 blur-[160px]" />
      <div className="mx-auto max-w-7xl px-6 py-32">
        <Reveal><p className="eyebrow">Contact</p></Reveal>
        <Reveal as="h2" className="display mt-8 text-[clamp(3.2rem,9vw,9rem)]">
          Have an app in mind?<br /><span className="serif text-volt">Let&apos;s build it.</span>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8">
            <Reveal>
              <p className="text-sm text-muted">Email</p>
              <button onClick={copy} className="group mt-2 flex items-center gap-4 text-left text-2xl font-medium tracking-tight md:text-3xl">
                <span className="break-all underline decoration-line-2 underline-offset-8 transition group-hover:decoration-volt">{site.email}</span>
                <span className="shrink-0 rounded-full border border-line-2 px-3 py-1 font-mono text-xs text-muted">{copied ? 'Copied ✓' : 'Copy'}</span>
              </button>
            </Reveal>
            <Reveal delay={0.05} className="flex flex-wrap gap-3">
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-volt">WhatsApp</a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">LinkedIn</a>
              <a href={`tel:${site.phone}`} className="btn btn-ghost">{site.phone}</a>
            </Reveal>
            <Reveal delay={0.1} className="panel rounded-[1.75rem] p-6 text-muted">
              <p className="text-fg">What to expect</p>
              <ol className="mt-4 space-y-3 text-sm">
                <li><span className="mr-3 font-mono text-volt">01</span>A short call to understand the product and the users.</li>
                <li><span className="mr-3 font-mono text-volt">02</span>A clear plan: screens, architecture, timeline.</li>
                <li><span className="mr-3 font-mono text-volt">03</span>Regular builds you can install, all the way to store release.</li>
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="panel space-y-3 rounded-[2rem] p-4 md:p-6" noValidate>
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={field} placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} aria-label="Name" />
                <input className={field} placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} aria-label="Email" />
              </div>
              <input className={field} placeholder="Phone (optional)" value={form.phoneNumber} onChange={e => setForm({ ...form, phoneNumber: e.target.value })} aria-label="Phone" />
              <textarea className={`${field} min-h-40 resize-y`} placeholder="Tell me about the app you want to build" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} aria-label="Message" />
              <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className={`text-sm ${state.status === 'error' ? 'text-red-400' : state.status === 'sent' ? 'text-volt' : 'text-muted'}`} aria-live="polite">
                  {state.msg || 'Prefer chat? WhatsApp works too.'}
                </p>
                <button disabled={state.status === 'sending'} className="btn btn-volt disabled:opacity-60">
                  {state.status === 'sending' ? 'Sending…' : 'Send message →'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useEffect(() => { document.title = 'Mohamed Ezzat · Flutter Developer' }, [])
  return (
    <>
      <Hero />
      <AppMarquee />
      <SelectedWork />
      <AllApps />
      <About />
      <Contact />
    </>
  )
}
