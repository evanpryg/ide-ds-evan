import { Building2, HeartHandshake, Sprout, Users } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Eyebrow, Headline, SlideRoot } from '../components/Slide'

const IMPACTS = [
  {
    icon: Sprout,
    title: 'More Economic Opportunities',
    body: 'Keterampilan yang sudah dimiliki hari ini dapat langsung menjadi sumber penghasilan.',
  },
  {
    icon: Users,
    title: 'Inclusive Opportunities',
    body: 'Terbuka bagi ibu rumah tangga, pelajar, pensiunan, dan pekerja lepas — tanpa syarat modal besar.',
  },
  {
    icon: Building2,
    title: 'Empowering Local Economy',
    body: 'Perputaran uang tetap berada di dalam komunitas tempat layanan itu diberikan.',
  },
  {
    icon: HeartHandshake,
    title: 'Stronger Communities',
    body: 'Saling membantu menjadi kebiasaan yang terstruktur, terukur, dan bernilai ekonomi.',
  },
]

const SDGS = [
  { code: '8', label: 'Decent Work &\nEconomic Growth', color: '#A21942' },
  { code: '9', label: 'Industry, Innovation\n& Infrastructure', color: '#FD6925' },
  { code: '10', label: 'Reduced\nInequalities', color: '#DD1367' },
  { code: '11', label: 'Sustainable Cities\n& Communities', color: '#FD9D24' },
]

export function S08Impact() {
  return (
    <SlideRoot tone="photo">
      <Photo name="impactLocalEconomy" className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-navy-deep/88" />
      <div className="scrim-navy absolute inset-0" />

      <div className="relative z-10 flex size-full flex-col px-[80px] pt-[56px] pb-[46px]">
        <div className="flex flex-1 gap-14">
          {/* Narrative column ------------------------------------------- */}
          <div className="flex flex-1 flex-col">
            <Eyebrow className="mb-4" accent="text-accent">
              07 · Expected Impact
            </Eyebrow>
            <Headline className="text-white" size="md">
              Creating Impact
              <br />
              Beyond Technology.
            </Headline>

            <div className="mt-9 flex flex-1 flex-col justify-center gap-5">
              {IMPACTS.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="size-5" strokeWidth={2.1} aria-hidden />
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-[19px] font-bold tracking-tight text-white">{title}</h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-white/58">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photographic collage ---------------------------------------- */}
          <div className="flex w-[520px] shrink-0 flex-col gap-4 pt-2">
            <figure className="relative flex-1 overflow-hidden rounded-2xl ring-1 ring-white/12">
              <Photo name="impactCommunity" className="size-full" />
              <div className="scrim-bottom absolute inset-0" />
              <figcaption className="absolute inset-x-6 bottom-5 text-[15px] leading-snug font-medium text-white/85">
                Teknologi hanya alat. Dampaknya diukur dari manusia yang hidupnya berubah.
              </figcaption>
            </figure>

            <div className="grid h-[190px] shrink-0 grid-cols-2 gap-4">
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/12">
                <Photo name="implementationCommunity" className="size-full" />
                <div className="absolute inset-0 bg-navy-deep/15" />
              </div>
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/12">
                <Photo name="problemHelper" className="size-full" />
                <div className="absolute inset-0 bg-navy-deep/15" />
              </div>
            </div>
          </div>
        </div>

        {/* SDG alignment -------------------------------------------------- */}
        <div className="mt-7 flex shrink-0 items-center gap-7 rounded-xl border border-white/10 bg-navy-deep/65 px-8 py-5">
          <div className="shrink-0 border-r border-white/12 pr-7">
            <p className="text-eyebrow text-[11px] text-accent">Keterkaitan</p>
            <p className="mt-1 text-[15px] font-bold text-white">Sustainable Development Goals</p>
          </div>
          <div className="grid flex-1 grid-cols-4 gap-5">
            {SDGS.map(({ code, label, color }) => (
              <div key={code} className="flex items-center gap-3">
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-md text-[13px] font-bold text-white"
                  style={{ background: color }}
                >
                  {code}
                </span>
                <span className="text-[12px] leading-snug whitespace-pre-line text-white/65">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideRoot>
  )
}
