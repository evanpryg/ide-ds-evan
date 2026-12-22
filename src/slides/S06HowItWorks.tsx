import {
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  FilePlus2,
  Link2,
  MousePointerClick,
  Search,
  UserCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Eyebrow, Headline, SlideRoot } from '../components/Slide'
import type { PhotoName } from '../data/photos'

type Journey = {
  label: string
  who: string
  photo: PhotoName
  text: string
  ring: string
  rail: string
  chip: string
  steps: { icon: LucideIcon; title: string; body: string }[]
}

const JOURNEYS: Journey[] = [
  {
    label: 'Customer Journey',
    who: 'Bagi yang membutuhkan bantuan',
    photo: 'journeyCustomer',
    text: 'text-primary',
    ring: 'ring-primary/25',
    rail: 'from-primary/10 via-primary/45 to-primary/10',
    chip: 'bg-primary/8',
    steps: [
      { icon: Search, title: 'Search', body: 'Cari layanan sesuai kebutuhan dan lokasi.' },
      { icon: MousePointerClick, title: 'Choose', body: 'Bandingkan helper lewat rating dan ulasan.' },
      { icon: CalendarCheck, title: 'Book', body: 'Pesan sesuai jadwal dan kesepakatan harga.' },
      { icon: CheckCircle2, title: 'Complete', body: 'Pekerjaan selesai, lalu beri penilaian.' },
    ],
  },
  {
    label: 'Helper Journey',
    who: 'Bagi yang memiliki keterampilan',
    photo: 'journeyHelper',
    text: 'text-[#17A398]',
    ring: 'ring-[#17A398]/25',
    rail: 'from-[#17A398]/10 via-[#17A398]/45 to-[#17A398]/10',
    chip: 'bg-[#17A398]/8',
    steps: [
      { icon: UserCheck, title: 'Register', body: 'Daftar dan lengkapi verifikasi identitas.' },
      { icon: FilePlus2, title: 'Create', body: 'Susun layanan, keahlian, dan tarif.' },
      { icon: Link2, title: 'Connect', body: 'Terhubung dengan customer di sekitarnya.' },
      { icon: CircleDollarSign, title: 'Earn', body: 'Selesaikan pekerjaan dan terima penghasilan.' },
    ],
  },
]

export function S06HowItWorks() {
  return (
    <SlideRoot tone="light">
      <div className="flex size-full flex-col px-[80px] pt-[54px] pb-[46px]">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="mb-4">05 · How It Works</Eyebrow>
            <Headline className="text-navy" size="md">
              Simple. Connected. Empowering.
            </Headline>
          </div>
          <p className="max-w-[330px] pb-1.5 text-right text-[15px] leading-relaxed text-slate-muted">
            Dua alur yang berbeda, bertemu pada satu transaksi yang sama.
          </p>
        </div>

        <div className="mt-8 flex flex-1 flex-col gap-6">
          {JOURNEYS.map(({ label, who, photo, text, ring, rail, chip, steps }) => (
            <section
              key={label}
              className={`flex flex-1 overflow-hidden rounded-2xl bg-white ring-1 ${ring} shadow-[0_16px_40px_-30px_rgba(20,43,74,0.45)]`}
            >
              {/* Visual anchor */}
              <div className="relative w-[228px] shrink-0 overflow-hidden">
                <Photo name={photo} className="size-full" />
                <div className="absolute inset-0 bg-gradient-to-br from-navy-deep/55 to-navy-deep/15" />
              </div>

              {/* Journey content */}
              <div className="flex flex-1 flex-col justify-center px-10 py-7">
                <div className="flex items-baseline gap-3">
                  <h3 className="text-[21px] font-bold tracking-tight text-navy">{label}</h3>
                  <span className={`text-[13px] font-medium ${text}`}>{who}</span>
                </div>

                <div className="relative mt-7">
                  {/* rail sits behind the step markers */}
                  <div
                    className={`absolute top-[21px] right-10 left-10 h-px bg-gradient-to-r ${rail}`}
                    aria-hidden
                  />

                  <div className="relative grid grid-cols-4 gap-6">
                    {steps.map(({ icon: Icon, title, body }, i) => (
                      <div key={title} className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span
                            className={`grid size-[42px] shrink-0 place-items-center rounded-full ${chip} ring-4 ring-white ${text}`}
                          >
                            <Icon className="size-[19px]" strokeWidth={2.2} aria-hidden />
                          </span>
                          {i < steps.length - 1 && (
                            <ChevronRight
                              className="ml-auto size-4 text-mist"
                              strokeWidth={2.6}
                              aria-hidden
                            />
                          )}
                        </div>

                        <h4 className="mt-3.5 text-[18px] font-bold tracking-tight text-navy">
                          {title}
                        </h4>
                        <p className="mt-1.5 text-[13.5px] leading-snug text-slate-muted">{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </SlideRoot>
  )
}
