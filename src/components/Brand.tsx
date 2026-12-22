import { asset } from '../lib/asset'

/** The hands symbol on its own — used for compact placements. */
export function BrandMark({ className = 'h-10' }: { className?: string }) {
  return (
    <img
      src={asset('images/tohelp-mark.png')}
      alt="Simbol TO HELP"
      className={`${className} w-auto object-contain`}
      draggable={false}
    />
  )
}

/** The full logo lockup: symbol above the TO HELP wordmark. */
export function BrandLockup({ className = 'h-24' }: { className?: string }) {
  return (
    <img
      src={asset('images/tohelp-logo.png')}
      alt="Logo TO HELP"
      className={`${className} w-auto object-contain`}
      draggable={false}
    />
  )
}

/** Typographic wordmark, for places where the raster lockup is too heavy. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-bold tracking-tight ${className}`}>
      <span className="text-primary">TO</span>
      <span className="text-[#19b2a0]"> HELP</span>
    </span>
  )
}
