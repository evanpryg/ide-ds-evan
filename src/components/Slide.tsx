import type { ReactNode } from 'react'

type SlideRootProps = {
  children: ReactNode
  /** Surface treatment behind the slide content. */
  tone?: 'navy' | 'light' | 'photo'
  className?: string
}

export function SlideRoot({ children, tone = 'light', className = '' }: SlideRootProps) {
  const toneClass =
    tone === 'navy'
      ? 'bg-navy text-white'
      : tone === 'photo'
        ? 'bg-navy-deep text-white'
        : 'bg-light text-ink'

  return (
    <section className={`grain relative size-full overflow-hidden ${toneClass} ${className}`}>
      {children}
    </section>
  )
}

/** Small uppercase label that sits above a headline. */
export function Eyebrow({
  children,
  className = '',
  accent = 'text-primary',
}: {
  children: ReactNode
  className?: string
  accent?: string
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px w-8 ${accent === 'text-primary' ? 'bg-primary' : 'bg-accent'}`} />
      <span className={`text-eyebrow text-[13px] ${accent}`}>{children}</span>
    </div>
  )
}

/** The main slide headline. */
export function Headline({
  children,
  className = '',
  size = 'lg',
}: {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}) {
  const sizes = {
    sm: 'text-[40px]',
    md: 'text-[54px]',
    lg: 'text-[68px]',
    xl: 'text-[92px]',
  }
  return (
    <h2 className={`text-display text-balance-pretty ${sizes[size]} ${className}`}>{children}</h2>
  )
}

/** Supporting paragraph under a headline. */
export function Lede({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[19px] leading-relaxed ${className}`}>{children}</p>
}

/** A numbered marker used by the journey and roadmap slides. */
export function StepBadge({
  n,
  tone = 'primary',
  className = '',
}: {
  n: number | string
  tone?: 'primary' | 'light' | 'outline'
  className?: string
}) {
  const tones = {
    primary: 'bg-primary text-white',
    light: 'bg-white text-navy',
    outline: 'border border-white/35 text-white',
  }
  return (
    <span
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[14px] font-bold tabular-nums ${tones[tone]} ${className}`}
    >
      {typeof n === 'number' ? String(n).padStart(2, '0') : n}
    </span>
  )
}

/** Caption shown in the corner of full-bleed photographic slides. */
export function PhotoCaption({ children }: { children: ReactNode }) {
  return (
    <span className="absolute right-7 bottom-6 z-20 max-w-[280px] text-right text-[11px] leading-snug text-white/45">
      {children}
    </span>
  )
}
