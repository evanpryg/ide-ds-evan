/**
 * Every slide is authored on this fixed canvas and scaled to the viewport by
 * the deck shell, so a layout is written once and looks identical on a laptop,
 * a projector or a 4K display.
 */
export const CANVAS = { width: 1600, height: 900 } as const

/** Scale that fits the canvas inside the given viewport without cropping. */
export function fitScale(viewportWidth: number, viewportHeight: number): number {
  return Math.min(viewportWidth / CANVAS.width, viewportHeight / CANVAS.height)
}
