import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject, projects } from '@/data/projects'
import { shotsOf, site, storeOf } from '@/lib/site'
import { AppIcon, Reveal, SplitText, StoreButtons, ease } from '@/components/ui-bits'
import { ScreenWall, ScrollStory, ShowcaseHero } from '@/components/Showcase'
import NotFound from './NotFound'

function HeroShots({ project }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -40])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -180])
  const shots = shotsOf(project.slug)
  const pick = shots.length > 3 ? [shots[1], shots[0], shots[2]] : shots
  const ys = [y1, y2, y3]

  if (!pick.length) {
    return (
      <div ref={ref} className="relative grid h-[420px] place-items-center">
        <div className="absolute size-80 rounded-full blur-[100px]" style={{ background: project.accent, opacity: 0.35 }} />
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease }}>
          <AppIcon project={project} size={220} className="shadow-2xl" />
        </motion.div>
      </div>
    )
  }

  return (
    <div ref={ref} className="relative h-[480px] md:h-[620px]">
      <div className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]" style={{ background: project.accent, opacity: 0.35 }} />
      {pick.map((s, k) => {
        const center = pick.length === 1 || k === 1 || (pick.length === 2 && k === 0)
        const left = pick.length === 1 ? 50 : pick.length === 2 ? [38, 62][k] : [22, 50, 78][k]
        return (
          <motion.div key={s.src} style={{ y: ys[k], left: `${left}%`, zIndex: center ? 3 : 1 }}
            className="absolute top-1/2 w-[42%] max-w-[230px]"
            initial={{ opacity: 0, y: 100, rotate: 0 }}
            animate={{ opacity: 1, rotate: pick.length === 3 ? [-8, 0, 8][k] : pick.length === 2 ? [-5, 5][k] : 0 }}
            transition={{ duration: 1.3, ease, delay: 0.2 + k * 0.1 }}>
            <img src={s.url} alt={`${project.name} screen`} className={`-translate-x-1/2 -translate-y-1/2 rounded-[1.8rem] border border-white/15 shadow-[0_50px_120px_-30px_rgba(0,0,0,.9)] ${center ? 'scale-110' : 'opacity-80'}`} />
          </motion.div>
        )
      })}
    </div>
  )
}

function Gallery({ project }) {
  const shots = shotsOf(project.slug)
  if (shots.length < 2) return null
  return (
    <section className="py-24">
      <div className="mx-auto flex max-w-7xl items-end justify-between px-6">
        <Reveal><p className="eyebrow">Screens</p><h2 className="display mt-5 text-4xl md:text-6xl">Inside the app</h2></Reveal>
        <p className="hidden font-mono text-sm text-muted md:block">{shots.length} screens · scroll →</p>
      </div>
      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
        {shots.map((s, k) => (
          <motion.img key={s.src} src={s.url} alt={`${project.name} screen ${k + 1}`} loading="lazy"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: Math.min(k, 5) * 0.06 }}
            className="h-[480px] w-auto shrink-0 snap-start rounded-[1.75rem] border border-white/10 md:h-[560px]"
            style={{ aspectRatio: `${s.w} / ${s.h}` }} />
        ))}
      </div>
    </section>
  )
}

function Story({ project }) {
  const blocks = project.problem
    ? [['The challenge', project.problem], ['The approach', project.solution], ['The outcome', project.impact]]
    : null
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal><p className="eyebrow">{blocks ? 'Case study' : 'Highlights'}</p></Reveal>
      <Reveal as="h2" className="display mt-6 max-w-4xl text-5xl md:text-7xl">
        {blocks ? <>The story behind <span className="serif" style={{ color: project.accent }}>{project.name}.</span></> : <>What {project.name} <span className="serif" style={{ color: project.accent }}>does best.</span></>}
      </Reveal>
      {blocks && (
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {blocks.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="panel rounded-[1.75rem] p-8">
              <p className="font-mono text-xs uppercase tracking-[.14em]" style={{ color: project.accent }}>{String(i + 1).padStart(2, '0')} · {t}</p>
              <p className="mt-6 text-lg leading-relaxed text-fg/90">{d}</p>
            </Reveal>
          ))}
        </div>
      )}
      <div className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-3">
        {project.features.map((f, i) => (
          <Reveal key={f} delay={i * 0.06} className="bg-ink p-8 md:p-10">
            <span className="grid size-10 place-items-center rounded-xl font-mono text-sm text-ink" style={{ background: project.accent }}>{i + 1}</span>
            <p className="mt-8 text-xl font-medium tracking-tight md:text-2xl">{f}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function AppPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  useEffect(() => { if (project) document.title = `${project.name} · ${project.tagline} — Mohamed Ezzat` }, [project])
  if (!project) return <NotFound />

  const st = storeOf(slug)
  const idx = projects.findIndex(p => p.slug === slug)
  const next = projects[(idx + 1) % projects.length]
  const related = (project.related || []).map(getProject).filter(Boolean)
  const platforms = [project.appStore && 'iOS', project.googlePlay && 'Android'].filter(Boolean).join(' · ')

  const meta = [
    st.downloads && ['Installs', st.downloads, 'Google Play'],
    st.rating && ['Rating', `${st.rating}★`, 'Store average'],
    ['Platforms', platforms, 'One Flutter codebase'],
    ['Category', project.category, `App ${String(idx + 1).padStart(2, '0')} of ${projects.length}`],
  ].filter(Boolean)

  return (
    <article key={slug}>
      <section className="relative overflow-hidden pt-28 md:pt-32">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="absolute -right-40 -top-40 -z-10 size-[700px] rounded-full blur-[160px]" style={{ background: project.accent, opacity: 0.16 }} />
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/#apps" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">← All apps</Link>
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease }} className="flex items-center gap-4">
                <AppIcon project={project} size={80} className="shadow-2xl" />
                <div>
                  <p className="eyebrow">{project.category}</p>
                  <p className="mt-1 text-sm text-muted">Built with Flutter by {site.name}</p>
                </div>
              </motion.div>
              <h1 className="display mt-8 text-[clamp(3.4rem,9vw,8rem)]"><SplitText text={project.name} delay={0.1} /></h1>
              <p className="serif mt-2 text-3xl md:text-4xl" style={{ color: project.accent }}><SplitText text={project.tagline} delay={0.3} stagger={0.04} /></p>
              <Reveal delay={0.5}><p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">{project.summary}</p></Reveal>
              <Reveal delay={0.6} className="mt-10"><StoreButtons project={project} size="lg" /></Reveal>
            </div>
            {project.showcase ? <ShowcaseHero project={project} /> : <HeroShots project={project} />}
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-7xl px-6">
          <div className={`grid grid-cols-2 gap-px border-y border-line bg-line ${meta.length === 4 ? 'md:grid-cols-4' : meta.length === 3 ? 'md:grid-cols-3' : ''}`}>
            {meta.map(([k, v, sub], i) => (
              <Reveal key={k} delay={i * 0.05} className={`bg-ink py-7 ${i % 2 ? 'pl-6' : ''} ${i ? 'md:pl-8' : ''} ${meta.length % 2 && i === meta.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
                <p className="font-mono text-xs uppercase tracking-[.14em] text-muted">{k}</p>
                <p className="display mt-3 text-3xl md:text-4xl">{v}</p>
                <p className="mt-1 text-sm text-dim">{sub}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {project.showcase ? <><ScrollStory project={project} /><ScreenWall project={project} /></> : <Gallery project={project} />}
      <Story project={project} />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="panel grid gap-10 rounded-[2rem] p-8 md:grid-cols-[1fr_2fr] md:p-12">
          <div>
            <p className="eyebrow">Built with</p>
            <p className="mt-4 text-muted">My role: Flutter development, from app architecture to store release.</p>
          </div>
          <div className="flex flex-wrap content-start gap-2">
            {project.stack.map(t => <span key={t} className="rounded-full border border-line-2 px-4 py-2">{t}</span>)}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <Reveal><p className="eyebrow">Same product family</p></Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {related.map(r => (
              <Link key={r.slug} to={`/work/${r.slug}`} className="panel group flex items-center gap-5 rounded-[1.75rem] p-6 transition hover:border-white/25">
                <AppIcon project={r} size={64} />
                <div className="flex-1"><p className="text-xl font-medium tracking-tight">{r.name}</p><p className="text-muted">{r.tagline}</p></div>
                <span className="text-2xl transition group-hover:translate-x-1">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-ink md:p-16" style={{ background: project.accent }}>
          <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(255,255,255,.45),transparent_60%)]" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="display max-w-2xl text-4xl md:text-6xl">Want an app like {project.name}?</h2>
            <div className="flex flex-wrap gap-3">
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn bg-ink text-fg hover:bg-black">Message on WhatsApp</a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(`An app like ${project.name}`)}`} className="btn border border-ink/30 hover:bg-ink/10">Email me</a>
            </div>
          </div>
        </div>
      </section>

      <Link to={`/work/${next.slug}`} className="group block border-t border-line">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-16 md:py-24">
          <div>
            <p className="eyebrow">Next app</p>
            <p className="display mt-6 text-5xl transition duration-500 group-hover:translate-x-3 md:text-8xl">{next.name}</p>
            <p className="serif mt-2 text-2xl text-muted">{next.tagline}</p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-full opacity-0 blur-3xl transition duration-700 group-hover:opacity-60" style={{ background: next.accent }} />
            <AppIcon project={next} size={120} className="relative transition duration-700 group-hover:rotate-6 group-hover:scale-110" />
          </div>
        </div>
      </Link>
    </article>
  )
}
