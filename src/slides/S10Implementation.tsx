import { Handshake, MapPin, Rocket, TrendingUp, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Eyebrow, Headline, SlideRoot } from '../components/Slide'
import type { PhotoName } from '../data/photos'

type Phase = {
  icon: LucideIcon
  title: string
  body: string
  photo: PhotoName
}

const PHASES: Phase[] = [
  {
    icon: Wrench,
    title: 'Product Development',
    body: 'Menyusun prototipe, menguji alur inti, dan memvalidasi kebutuhan pengguna.',
    photo: 'implementationTeam',
  },
  {
    icon: Handshake,
    title: 'Local Partnership',
    body: 'Menggandeng komunitas, UMKM, dan pemerintah daerah sebagai mitra awal.',
    photo: 'implementationCommunity',
  },
  {
    icon: Rocket,
    title: 'Pilot Implementation',
    body: 'Uji coba terbatas di Sidoarjo, lalu diperluas ke Surabaya.',
    photo: 'opportunityMarket',
  },
  {
    icon: TrendingUp,
    title: 'Growth & Expansion',
    body: 'Memperluas kategori layanan dan jangkauan wilayah secara bertahap.',
    photo: 'impactLocalEconomy',
  },
]

const INDICATORS = [
  'Jumlah helper terdaftar',
  'Jumlah customer aktif',
  'Jumlah transaksi selesai',
  'Tingkat kepuasan pengguna',
  'Peluang kerja yang tercipta',
]

export function S10Implementation() {
  return (
    <SlideRoot tone="light">
      <div className="flex size-full flex-col px-[80px] pt-[56px] pb-[46px]">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="mb-4">09 · Implementation Strategy</Eyebrow>
            <Headline className="text-navy" size="md">
              From Idea to Real Impact.
            </Headline>
          </div>
          <div className="flex items-center gap-2.5 rounded-full bg-navy px-5 py-2.5">
            <MapPin className="size-4 text-accent" strokeWidth={2.4} aria-hidden />
            <span className="text-[14px] font-medium text-white">
              Target awal: Sidoarjo &amp; Surabaya
            </span>
          </div>
        </div>

        {/* Roadmap -------------------------------------------------------- */}
        <div className="relative mt-8 flex flex-1 flex-col">
          <div className="relative grid h-full grid-cols-4 gap-6">
            {PHASES.map(({ icon: Icon, title, body, photo }, i) => (
              <article key={title} className="flex flex-col">
                <div className="relative min-h-[180px] flex-1 overflow-hidden rounded-xl">
                  <Photo name={photo} className="size-full" />
                  <div className="absolute inset-0 bg-navy-deep/35" />
                  <span className="absolute top-3 left-3 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-bold tabular-nums text-navy">
                    Fase 0{i + 1}
                  </span>
                </div>

                <div className="relative mt-[12px] flex justify-center">
                  <span className="grid size-[34px] place-items-center rounded-full border-[3px] border-light bg-primary text-white shadow-[0_4px_12px_-3px_rgba(40,120,208,0.6)]">
                    <Icon className="size-[15px]" strokeWidth={2.4} aria-hidden />
                  </span>
                </div>

                <h3 className="mt-4 text-center text-[18px] leading-tight font-bold tracking-tight text-navy">
                  {title}
                </h3>
                <p className="mt-2 text-center text-[13.5px] leading-relaxed text-slate-muted">{body}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Indicators ----------------------------------------------------- */}
        <div className="mt-6 flex items-center gap-7 rounded-xl border border-mist bg-white px-8 py-5">
          <div className="shrink-0 border-r border-mist pr-7">
            <p className="text-eyebrow text-[11px] text-primary">Indikator</p>
            <p className="mt-1 text-[15px] font-bold text-navy">Ukuran Keberhasilan</p>
          </div>
          <div className="flex flex-1 items-center justify-between gap-4">
            {INDICATORS.map((indicator) => (
              <div key={indicator} className="flex items-center gap-2.5">
                <span className="size-2 shrink-0 rounded-full bg-primary/35" aria-hidden />
                <span className="text-[13.5px] leading-snug text-ink/75">{indicator}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideRoot>
  )
}
