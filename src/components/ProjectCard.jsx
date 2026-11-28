import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog.jsx';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Apple, Maximize2, Play, Sparkles, Star } from 'lucide-react';
import { useRef, useState } from 'react';

// Renders "**Label:** text" segments with the label in bold.
export function RichText({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return parts.map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-semibold text-foreground">{part}</strong>
      : <span key={i}>{part}</span>
  )
}

const initials = (title) =>
  title.split(/[\s:–-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()

// Shared image frame: same 10:7 ratio for every card (matches the 900×630 banners, so nothing is cropped).
export function ProjectMedia({ project, large = false }) {
  if (!project.image) {
    return (
      <div className="media-placeholder absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className={`relative grid place-items-center rounded-[22%] bg-white/10 backdrop-blur-md ring-1 ring-white/20 shadow-2xl ${large ? 'size-32 text-4xl' : 'size-20 text-2xl'} font-bold text-white`}>
          {initials(project.title)}
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-amber-400" />
          </span>
          In development
        </span>
      </div>
    )
  }

  if (project.imageFit === 'logo' || (project.imageFit === undefined && isSquareLogo(project))) {
    return (
      <div className="absolute inset-0 overflow-hidden">
        {/* ambient backdrop built from the logo's own colours */}
        <img src={project.image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-150 object-cover opacity-70 blur-3xl saturate-150" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-black/30 to-black/65" />
        <div className="absolute inset-0 media-grid opacity-40" />
        <div className="absolute inset-0 grid place-items-center">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className={`logo-icon aspect-square rounded-[22%] object-cover shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/25 transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06] ${large ? 'w-[38%]' : 'w-[40%]'}`}
          />
        </div>
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      loading="lazy"
      className={`absolute inset-0 h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.05] ${large ? 'object-contain bg-black/40' : 'object-cover'}`}
    />
  )
}

// Square raster images (jpg/png app icons) are treated as logos.
function isSquareLogo(project) {
  return typeof project.image === 'string' && /\.(jpe?g)(\?|$)/i.test(project.image)
}

function StoreButtons({ project, size = 'sm' }) {
  const base = size === 'sm'
    ? 'h-9 px-3.5 text-xs gap-1.5'
    : 'h-11 px-5 text-sm gap-2'
  return (
    <div className="flex flex-wrap gap-2">
      {project.googlePlay && (
        <a href={project.googlePlay} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
          className={`store-btn inline-flex items-center rounded-full font-medium ${base}`}>
          <Play className="size-3.5 fill-current" /> Google Play
        </a>
      )}
      {project.appStore && (
        <a href={project.appStore} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
          className={`store-btn inline-flex items-center rounded-full font-medium ${base}`}>
          <Apple className="size-3.5" /> App Store
        </a>
      )}
    </div>
  )
}

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // gentle 3D tilt + cursor spotlight
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 150, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 150, damping: 20 })
  const sx = useTransform(mx, v => `${v * 100}%`)
  const sy = useTransform(my, v => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx} ${sy}, color-mix(in oklch, var(--primary) 18%, transparent), transparent 65%)`

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => { mx.set(0.5); my.set(0.5) }

  const inDev = project.status === 'In Development'

  return (
    <>
      <motion.article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
        className={`project-card group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card/80 backdrop-blur-sm ${project.isFeatured ? 'border-primary/30' : 'border-border/60'}`}
      >
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: spotlight }} />

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative block aspect-[10/7] w-full overflow-hidden bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={`Preview ${project.title}`}
        >
          <ProjectMedia project={project} />
          <span className="shine" aria-hidden />
          <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-3 top-3 grid size-9 translate-y-1 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-md ring-1 ring-white/20 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Maximize2 className="size-4" />
          </span>
        </button>

        <div className="relative z-20 flex flex-1 flex-col gap-3 p-5">
          <div className="flex flex-wrap items-center gap-2">
            {project.isFeatured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary ring-1 ring-primary/25">
                <Star className="size-3 fill-current" /> Featured
              </span>
            )}
            {inDev && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-500 ring-1 ring-amber-500/30">
                <Sparkles className="size-3" /> In development
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-primary">{project.title}</h3>

          <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">
            <RichText text={project.description} />
          </p>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-md bg-primary/8 px-2 py-0.5 text-[11px] font-medium text-primary/90 ring-1 ring-primary/15">
                {tech}
              </span>
            ))}
          </div>

          {(project.googlePlay || project.appStore) && (
            <div className="pt-2"><StoreButtons project={project} /></div>
          )}
        </div>
      </motion.article>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] gap-0 overflow-y-auto border-border/60 p-0 sm:max-w-3xl">
          <div className="relative aspect-[10/7] w-full overflow-hidden rounded-t-lg bg-muted">
            <ProjectMedia project={project} large />
          </div>
          <div className="space-y-4 p-6">
            <DialogTitle className="text-2xl font-bold">{project.title}</DialogTitle>
            <DialogDescription asChild>
              <p className="text-base leading-relaxed text-muted-foreground"><RichText text={project.description} /></p>
            </DialogDescription>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary ring-1 ring-primary/20">{tech}</span>
              ))}
            </div>
            <StoreButtons project={project} size="lg" />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
