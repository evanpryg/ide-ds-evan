import { useCallback, useEffect, useRef, useState } from 'react'

/** True when the keystroke belongs to a field the user is typing into. */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true

  const tag = target.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true

  return target.closest('[data-keyboard-capture]') !== null
}

export type Direction = 1 | -1

/**
 * Current slide plus the direction it was reached from, kept in one piece of
 * state so a transition never animates the wrong way, and so no ref has to be
 * written during render.
 */
type Position = { index: number; direction: Direction }

export function useDeckNavigation(total: number) {
  const [{ index, direction }, setPosition] = useState<Position>({ index: 0, direction: 1 })

  const goTo = useCallback(
    (target: number) => {
      setPosition((current) => {
        const clamped = Math.min(Math.max(target, 0), total - 1)
        if (clamped === current.index) return current
        return { index: clamped, direction: clamped > current.index ? 1 : -1 }
      })
    },
    [total],
  )

  const step = useCallback(
    (delta: Direction) => {
      setPosition((current) => {
        const clamped = Math.min(Math.max(current.index + delta, 0), total - 1)
        if (clamped === current.index) return current
        return { index: clamped, direction: delta }
      })
    },
    [total],
  )

  const next = useCallback(() => step(1), [step])
  const previous = useCallback(() => step(-1), [step])

  return { index, direction, goTo, next, previous, isFirst: index === 0, isLast: index === total - 1 }
}

type KeyboardOptions = {
  onNext: () => void
  onPrevious: () => void
  onFirst: () => void
  onLast: () => void
  onToggleOverview: () => void
  onToggleFullscreen: () => void
  onEscape: () => void
  onJump: (index: number) => void
}

/**
 * Presenter keyboard shortcuts. Keys are ignored while the user is typing in a
 * field or interacting with an element that opts out via data-keyboard-capture.
 */
export function useDeckKeyboard(options: KeyboardOptions) {
  // The listener is attached once; this keeps it pointing at the latest
  // callbacks without writing to a ref during render.
  const handlers = useRef(options)
  useEffect(() => {
    handlers.current = options
  })

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (isTypingTarget(event.target)) return
      if (event.metaKey || event.ctrlKey || event.altKey) return

      const h = handlers.current

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          event.preventDefault()
          h.onNext()
          break
        case ' ':
          event.preventDefault()
          h.onNext()
          break
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault()
          h.onPrevious()
          break
        case 'Home':
          event.preventDefault()
          h.onFirst()
          break
        case 'End':
          event.preventDefault()
          h.onLast()
          break
        case 'o':
        case 'O':
          event.preventDefault()
          h.onToggleOverview()
          break
        case 'f':
        case 'F':
          event.preventDefault()
          h.onToggleFullscreen()
          break
        case 'Escape':
          h.onEscape()
          break
        default:
          if (/^[1-9]$/.test(event.key)) {
            event.preventDefault()
            h.onJump(Number(event.key) - 1)
          } else if (event.key === '0') {
            event.preventDefault()
            h.onJump(9)
          }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}

/** Fullscreen toggle that stays in sync when the user leaves with F11/Esc. */
export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const sync = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  const toggle = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      /* Fullscreen can be refused by the browser; the deck still works. */
    }
  }, [])

  return { isFullscreen, toggle }
}
