import { useLayoutEffect, useRef, useState } from 'react'
import type { ComponentType } from 'react'
import { CANVAS } from '../lib/canvas'

/**
 * Renders a real slide, scaled down to fit its container.
 *
 * The overview shows live slides rather than static images, so a thumbnail can
 * never drift out of sync with the slide it represents.
 */
export function SlideThumb({ component: Component }: { component: ComponentType }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / CANVAS.width)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative aspect-video w-full overflow-hidden bg-light">
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: CANVAS.width,
          height: CANVAS.height,
          transform: `scale(${scale})`,
          visibility: scale === 0 ? 'hidden' : 'visible',
        }}
        aria-hidden
      >
        <Component />
      </div>
    </div>
  )
}
