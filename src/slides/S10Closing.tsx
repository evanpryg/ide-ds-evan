import { Photo } from '../components/Photo'
import { BrandLockup } from '../components/Brand'
import { PhotoCaption, SlideRoot } from '../components/Slide'

export function S10Closing() {
  return (
    <SlideRoot tone="photo">
      <Photo name="closing" className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-navy-deep/88" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/55 to-navy-deep/80" />

      {/* soft brand glow */}
      <div className="absolute top-1/2 left-1/2 size-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[120px]" />

      <div className="relative z-10 flex size-full flex-col items-center justify-center px-[120px] text-center">
        <p className="text-display text-[52px] text-white/90">Everyone needs help.</p>
        <p className="text-display mt-2 text-[52px]">
          <span className="bg-gradient-to-r from-accent to-[#4CC9B0] bg-clip-text text-transparent">
            Everyone has something to offer.
          </span>
        </p>

        <div className="my-9 h-px w-[160px] bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

        <p className="max-w-[880px] text-[23px] leading-relaxed text-white/65">
          Mari bangun dunia di mana saling membantu justru menciptakan lebih banyak peluang —
          karena setiap orang memiliki kebutuhan untuk dibantu, dan setiap orang juga memiliki
          potensi untuk membantu.
        </p>

        <BrandLockup className="mt-12 h-[92px] brightness-0 invert" />
        <p className="mt-4 text-[17px] font-medium tracking-wide text-accent-soft/80">
          Connecting People. Creating Opportunities.
        </p>
      </div>

      {/* Footer ---------------------------------------------------------- */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-[88px] pb-[56px]">
        <div className="border-l-2 border-accent pl-5 text-left">
          <p className="text-[17px] font-semibold text-white">Moh. Evan Prayoga, S.Pd.</p>
          <p className="mt-1 text-[13px] text-white/50">Trainer · Training of Trainers Program</p>
        </div>

        <p className="text-display text-[34px] tracking-[0.18em] text-white/90">THANK YOU</p>
      </div>

      <PhotoCaption>Foto: Camylla Battani / Unsplash</PhotoCaption>
    </SlideRoot>
  )
}
