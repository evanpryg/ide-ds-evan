import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2, RotateCcw, X } from 'lucide-react'
import { CANVAS, fitScale } from '../lib/canvas'
import { SlideThumb } from './SlideThumb'
import { useDeckKeyboard, useDeckNavigation, useFullscreen } from '../hooks/useDeckNavigation'
import type { SlideDefinition } from '../slides'

/** Scale factor that fits the fixed 1600x900 canvas inside the viewport. */
function useCanvasScale() {
  // Measured up front rather than in an effect, so the first paint is already
  // at the right size and no extra render is queued on mount.
  const [scale, setScale] = useState(() => fitScale(window.innerWidth, window.innerHeight))

  useLayoutEffect(() => {
    const measure = () => setScale(fitScale(window.innerWidth, window.innerHeight))
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', measure)
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', measure)
    }
  }, [])

  return scale
}

const IDLE_DELAY_MS = 3200

/**
 * Hides the presenter chrome after a few seconds of stillness.
 *
 * Callers combine the result with their own conditions, so when `disabled` is
 * set this only stops the timer — the chrome's visibility stays the caller's
 * decision, and no state is written from the effect on mount.
 */
function useIdleChrome(disabled: boolean) {
  const [idle, setIdle] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (disabled) return

    const sleepLater = () => {
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setIdle(true), IDLE_DELAY_MS)
    }
    const wake = () => {
      setIdle(false)
      sleepLater()
    }

    sleepLater()

    const events: (keyof WindowEventMap)[] = ['pointermove', 'pointerdown', 'keydown', 'wheel']
    events.forEach((event) => window.addEventListener(event, wake))

    return () => {
      window.clearTimeout(timer.current)
      events.forEach((event) => window.removeEventListener(event, wake))
    }
  }, [disabled])

  return idle
}

const variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 56, scale: 0.985 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -56, scale: 0.985 }),
}

export function Deck({ slides }: { slides: SlideDefinition[] }) {
  const total = slides.length
  const { index, direction, goTo, next, previous, isFirst, isLast } = useDeckNavigation(total)
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen()
  const [overviewOpen, setOverviewOpen] = useState(false)
  const scale = useCanvasScale()
  const idle = useIdleChrome(overviewOpen)

  const closeOverview = useCallback(() => setOverviewOpen(false), [])

  useDeckKeyboard({
    onNext: () => (overviewOpen ? undefined : next()),
    onPrevious: () => (overviewOpen ? undefined : previous()),
    onFirst: () => goTo(0),
    onLast: () => goTo(total - 1),
    onToggleOverview: () => setOverviewOpen((open) => !open),
    onToggleFullscreen: toggleFullscreen,
    onEscape: closeOverview,
    onJump: (target) => {
      if (target < total) {
        goTo(target)
        closeOverview()
      }
    },
  })

  // Touch swipe, so the deck is usable from a phone or tablet.
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }
  const onTouchEnd = (event: React.TouchEvent) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next()
      else previous()
    }
  }

  const Current = slides[index].component
  const progress = useMemo(() => ((index + 1) / total) * 100, [index, total])
  const chromeHidden = idle && !overviewOpen

  return (
    <div
      className="relative h-dvh w-screen overflow-hidden bg-navy-deep"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Stage ------------------------------------------------------------ */}
      {/*
        The canvas is larger than the viewport before scaling, so it is pinned
        to the centre with absolute positioning rather than flex/grid centring:
        grid clamps an oversized item to the start edge instead of letting it
        overflow symmetrically, which would push the slide off-centre.
      */}
      <div className="absolute inset-0">
        <div
          className="absolute top-1/2 left-1/2 overflow-hidden bg-light shadow-[0_0_120px_-30px_rgba(0,0,0,0.9)]"
          style={{
            width: CANVAS.width,
            height: CANVAS.height,
            transform: `translate(-50%, -50%) scale(${scale})`,
          }}
        >
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={index}
              className="absolute inset-0"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
            >
              <Current />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress --------------------------------------------------------- */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[3px] bg-white/8">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-accent"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Presenter chrome -------------------------------------------------- */}
      <div
        className={`absolute inset-x-0 bottom-0 z-40 flex items-center justify-between px-5 pb-5 transition-all duration-500 sm:px-8 sm:pb-6 ${
          chromeHidden ? 'pointer-events-none translate-y-3 opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-baseline gap-2.5 font-semibold tabular-nums">
          <span className="text-[17px] text-white">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-[12px] text-white/35">/ {String(total).padStart(2, '0')}</span>
          <span className="ml-2 hidden text-[12px] font-medium text-white/45 sm:inline">
            {slides[index].title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ChromeButton onClick={() => setOverviewOpen(true)} label="Daftar slide (O)">
            <LayoutGrid className="size-[17px]" strokeWidth={2} />
          </ChromeButton>
          <ChromeButton onClick={toggleFullscreen} label={isFullscreen ? 'Keluar layar penuh (F)' : 'Layar penuh (F)'}>
            {isFullscreen ? <Minimize2 className="size-[17px]" strokeWidth={2} /> : <Maximize2 className="size-[17px]" strokeWidth={2} />}
          </ChromeButton>
          <div className="ml-1 flex items-center gap-1.5">
            <ChromeButton onClick={previous} disabled={isFirst} label="Slide sebelumnya (←)">
              <ChevronLeft className="size-[19px]" strokeWidth={2.2} />
            </ChromeButton>
            <ChromeButton onClick={next} disabled={isLast} label="Slide berikutnya (→)" primary>
              <ChevronRight className="size-[19px]" strokeWidth={2.2} />
            </ChromeButton>
          </div>
        </div>
      </div>

      {/* Portrait hint ----------------------------------------------------- */}
      {/* A 16:9 deck is tiny in portrait; nudge phone users to turn the device. */}
      <div className="pointer-events-none absolute inset-x-0 top-[18%] z-30 flex justify-center px-6 portrait:flex landscape:hidden sm:hidden">
        <span className="flex items-center gap-2 rounded-full border border-white/15 bg-navy-deep/85 px-4 py-2 text-[12px] font-medium text-white/70 backdrop-blur-sm">
          <RotateCcw className="size-3.5 text-accent" strokeWidth={2.2} aria-hidden />
          Putar perangkat untuk tampilan penuh
        </span>
      </div>

      {/* Overview ---------------------------------------------------------- */}
      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            className="absolute inset-0 z-50 bg-navy-deep/96 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex items-center justify-between px-8 pt-7 pb-5">
              <div>
                <p className="text-eyebrow text-[11px] text-accent">Daftar Slide</p>
                <p className="mt-1 text-[22px] font-bold tracking-tight text-white">
                  TO HELP — Pitch Deck
                </p>
              </div>
              <ChromeButton onClick={closeOverview} label="Tutup daftar slide (Esc)">
                <X className="size-[18px]" strokeWidth={2.2} />
              </ChromeButton>
            </div>

            <div className="no-scrollbar h-[calc(100%-104px)] overflow-y-auto px-8 pb-10">
              <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
                {slides.map((slide, i) => {
                  const Thumb = slide.component
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        goTo(i)
                        closeOverview()
                      }}
                      className={`group relative overflow-hidden rounded-xl text-left ring-2 transition-all duration-200 hover:-translate-y-1 ${
                        i === index ? 'ring-accent' : 'ring-white/10 hover:ring-white/35'
                      }`}
                      aria-current={i === index}
                    >
                      <div className="relative">
                        <SlideThumb component={Thumb} />
                        <span className="absolute inset-0 bg-navy-deep/0 transition-colors group-hover:bg-navy-deep/10" />
                      </div>
                      <div className="flex items-center gap-2.5 bg-white/6 px-3 py-2.5">
                        <span
                          className={`text-[11px] font-bold tabular-nums ${i === index ? 'text-accent' : 'text-white/45'}`}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-[12px] font-medium text-white/85">{slide.title}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              <p className="mt-8 text-center text-[12px] text-white/30">
                Pintasan: ← → berpindah slide · Spasi maju · Home / End awal &amp; akhir · 1–9 lompat · O daftar slide · F layar penuh
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ChromeButton({
  children,
  onClick,
  label,
  disabled = false,
  primary = false,
}: {
  children: React.ReactNode
  onClick: () => void
  label: string
  disabled?: boolean
  primary?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`grid size-10 place-items-center rounded-full border transition-all duration-200 ${
        primary
          ? 'border-primary bg-primary text-white hover:bg-primary-dark'
          : 'border-white/15 bg-white/8 text-white/80 hover:border-white/30 hover:bg-white/15 hover:text-white'
      } disabled:pointer-events-none disabled:opacity-25`}
    >
      {children}
    </button>
  )
}
