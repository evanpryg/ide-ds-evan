import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { PHOTOS, photoUrl, type PhotoName } from '../data/photos'

type PhotoProps = {
  name: PhotoName
  className?: string
  /** Overrides the per-photo default focal point. */
  position?: string
  /** First-slide imagery is eager so the deck never opens on an empty frame. */
  priority?: boolean
}

/**
 * A photograph from the local image set, with a branded fallback so a missing
 * or broken file degrades into something presentable rather than a broken icon.
 */
export function Photo({ name, className = '', position, priority = false }: PhotoProps) {
  const [failed, setFailed] = useState(false)
  const meta = PHOTOS[name]

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-navy-soft via-navy to-navy-deep ${className}`}
        role="img"
        aria-label={meta.alt}
      >
        <div className="flex flex-col items-center gap-3 px-8 text-center">
          <ImageOff className="size-8 text-accent/60" strokeWidth={1.5} aria-hidden />
          <span className="max-w-xs text-xs leading-relaxed text-accent-soft/70">{meta.alt}</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={photoUrl(name)}
      alt={meta.alt}
      className={`object-cover ${className}`}
      style={{ objectPosition: position ?? meta.position ?? '50% 50%' }}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  )
}
