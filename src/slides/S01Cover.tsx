import { MousePointerClick } from 'lucide-react'
import { Photo } from '../components/Photo'
import { BrandLockup } from '../components/Brand'
import { PhotoCaption, SlideRoot } from '../components/Slide'

export function S01Cover() {
  return (
    <SlideRoot tone="photo">
      <Photo name="cover" className="absolute inset-0 size-full" priority />
      <div className="scrim-navy absolute inset-0" />

      {/* Accent rule running down the left edge */}
      <div className="absolute top-0 bottom-0 left-0 w-[6px] bg-gradient-to-b from-primary via-accent to-[#19b2a0]" />

      <div className="relative z-10 flex size-full flex-col justify-between px-[88px] py-[72px]">
        <div className="flex items-start justify-between">
          <BrandLockup className="h-[76px] brightness-0 invert" />
          <div className="flex items-center gap-2.5 rounded-full border border-white/18 bg-white/8 px-4 py-2 backdrop-blur-sm">
            <MousePointerClick className="size-4 text-accent" strokeWidth={2.2} aria-hidden />
            <span className="text-[13px] font-medium text-white/85">Help is just one click away.</span>
          </div>
        </div>

        <div className="max-w-[920px]">
          <p className="text-eyebrow mb-6 text-[13px] text-accent">Konsep Solusi Digital · Pitch Deck</p>

          <h1 className="text-display text-[116px] text-white">
            Connecting People.
            <br />
            <span className="bg-gradient-to-r from-accent to-[#4CC9B0] bg-clip-text text-transparent">
              Creating Opportunities.
            </span>
          </h1>

          <p className="mt-8 max-w-[640px] text-[21px] leading-relaxed text-white/75">
            Sebuah platform yang menghubungkan kebutuhan masyarakat dengan potensi keterampilan
            manusia — online maupun offline.
          </p>
        </div>

        <div className="flex items-end justify-between">
          <div className="border-l-2 border-accent pl-5">
            <p className="text-[19px] font-semibold text-white">Moh. Evan Prayoga, S.Pd.</p>
            <p className="mt-1 text-[14px] text-white/55">Trainer · Training of Trainers Program</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-medium text-white/50">Target awal implementasi</p>
            <p className="text-[15px] font-semibold text-white/85">Sidoarjo &amp; Surabaya, Jawa Timur</p>
          </div>
        </div>
      </div>

      <PhotoCaption>Foto: Hannah Busing / Unsplash</PhotoCaption>
    </SlideRoot>
  )
}
