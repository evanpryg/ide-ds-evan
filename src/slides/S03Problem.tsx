import { Search, TrendingDown } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Eyebrow, Headline, SlideRoot } from '../components/Slide'

const SIDES = [
  {
    photo: 'problemCustomer' as const,
    icon: Search,
    label: 'People Need Help',
    tint: 'text-primary',
    ring: 'ring-primary/20',
    chip: 'bg-primary/8',
    points: [
      'Sulit menemukan penyedia jasa yang sesuai.',
      'Informasi layanan tersebar dan tidak terpusat.',
      'Sulit memastikan kualitas dan kepercayaan.',
      'Proses mencari dan memesan jasa belum praktis.',
    ],
  },
  {
    photo: 'problemHelper' as const,
    icon: TrendingDown,
    label: 'People Need Opportunities',
    tint: 'text-[#17A398]',
    ring: 'ring-[#17A398]/20',
    chip: 'bg-[#17A398]/8',
    points: [
      'Punya keterampilan, tetapi sulit mendapatkan pelanggan.',
      'Potensi keterampilan belum dimanfaatkan optimal.',
      'Kesempatan memperoleh penghasilan masih terbatas.',
      'Sulit membangun reputasi dan portofolio.',
    ],
  },
]

export function S03Problem() {
  return (
    <SlideRoot tone="light">
      <div className="flex size-full flex-col px-[80px] pt-[60px] pb-[52px]">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="mb-4">02 · The Problem</Eyebrow>
            <Headline className="text-navy" size="lg">
              Two Sides, One Problem.
            </Headline>
          </div>
          <p className="max-w-[360px] pb-2 text-right text-[15px] leading-relaxed text-slate-muted">
            Keduanya ada di kota yang sama, pada waktu yang sama — namun jarang bertemu.
          </p>
        </div>

        <div className="mt-9 grid flex-1 grid-cols-2 gap-7">
          {SIDES.map(({ photo, icon: Icon, label, tint, ring, chip, points }) => (
            <article
              key={label}
              className={`flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ${ring} shadow-[0_18px_44px_-28px_rgba(20,43,74,0.42)]`}
            >
              <div className="relative h-[262px] shrink-0 overflow-hidden">
                <Photo name={photo} className="size-full" />
                <div className="scrim-soft absolute inset-0" />
                <div className="absolute bottom-4 left-5 flex items-center gap-2.5">
                  <span className={`grid size-9 place-items-center rounded-xl bg-white ${tint}`}>
                    <Icon className="size-[18px]" strokeWidth={2.3} aria-hidden />
                  </span>
                  <h3 className="text-[22px] font-bold tracking-tight text-white">{label}</h3>
                </div>
              </div>

              <ul className="flex flex-1 flex-col justify-center gap-4 px-7 py-7">
                {points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className={`mt-[9px] size-1.5 shrink-0 rounded-full ${chip} ${tint}`} style={{ background: 'currentColor' }} />
                    <span className="text-[16px] leading-snug text-ink/80">{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-center gap-5 rounded-xl border border-navy/8 bg-navy px-8 py-5">
          <span className="text-eyebrow shrink-0 text-[11px] text-accent">Inti Masalah</span>
          <p className="text-[19px] leading-snug font-medium text-white">
            Di satu sisi ada orang yang membutuhkan bantuan. Di sisi lain ada orang yang mampu
            memberikan bantuan.{' '}
            <span className="text-accent-soft">Namun keduanya belum selalu terhubung.</span>
          </p>
        </div>
      </div>
    </SlideRoot>
  )
}
