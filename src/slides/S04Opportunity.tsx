import { ArrowRight, Briefcase, HandHeart, Store, TrendingUp } from 'lucide-react'
import { Photo } from '../components/Photo'
import { BrandMark } from '../components/Brand'
import { Eyebrow, Headline, SlideRoot } from '../components/Slide'

const OPPORTUNITIES = [
  {
    icon: HandHeart,
    title: 'Akses Layanan',
    body: 'Mempermudah masyarakat menemukan layanan yang tepat, cepat, dan dapat dipercaya.',
  },
  {
    icon: Store,
    title: 'Akses Pasar',
    body: 'Membuka pasar baru bagi penyedia jasa yang selama ini hanya mengandalkan jaringan terbatas.',
  },
  {
    icon: TrendingUp,
    title: 'Ekonomi Lokal',
    body: 'Mendorong perputaran ekonomi lokal yang bertumpu pada keterampilan warga sendiri.',
  },
]

/** One end of the connection diagram. */
function Node({
  photo,
  label,
  role,
  icon: Icon,
}: {
  photo: 'opportunityMarket' | 'problemHelper'
  label: string
  role: string
  icon: typeof Briefcase
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative size-[168px] overflow-hidden rounded-full ring-4 ring-white shadow-[0_14px_34px_-16px_rgba(20,43,74,0.55)]">
        <Photo name={photo} className="size-full" />
      </div>
      <div className="text-center">
        <p className="flex items-center justify-center gap-1.5 text-[17px] font-bold text-navy">
          <Icon className="size-4 text-primary" strokeWidth={2.4} aria-hidden />
          {label}
        </p>
        <p className="mt-0.5 text-[13px] text-slate-muted">{role}</p>
      </div>
    </div>
  )
}

/** Animated-looking connector between a node and the platform. */
function Connector({ flip = false }: { flip?: boolean }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2 px-2">
      <div className="relative h-px w-full bg-gradient-to-r from-primary/15 via-primary/55 to-primary/15">
        <ArrowRight
          className={`absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 bg-light px-0.5 text-primary ${flip ? 'rotate-180' : ''}`}
          strokeWidth={2.6}
          aria-hidden
        />
      </div>
      <span className="text-[11px] font-medium tracking-wide text-slate-muted">
        {flip ? 'menawarkan jasa' : 'mencari bantuan'}
      </span>
    </div>
  )
}

export function S04Opportunity() {
  return (
    <SlideRoot tone="light">
      <div className="flex size-full flex-col px-[80px] pt-[60px] pb-[54px]">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="mb-4">03 · The Opportunity</Eyebrow>
            <Headline className="text-navy" size="lg">
              What If We Connect Them?
            </Headline>
          </div>
          <p className="max-w-[340px] pb-2 text-right text-[15px] leading-relaxed text-slate-muted">
            Masalahnya bukan kelangkaan — melainkan ketiadaan jembatan.
          </p>
        </div>

        {/* Connection diagram ------------------------------------------- */}
        {/* The panel grows to fill the space between the headline and the
            opportunity columns, keeping the diagram optically centred. */}
        <div className="mt-8 shrink-0 rounded-2xl border border-mist bg-white px-14 py-9 shadow-[0_18px_44px_-30px_rgba(20,43,74,0.4)]">
          <div className="flex items-start justify-between">
            <Node photo="opportunityMarket" label="Customer" role="Punya kebutuhan" icon={HandHeart} />

            <div className="flex flex-1 items-center gap-1 pt-[64px]">
              <Connector />

              <div className="flex shrink-0 flex-col items-center gap-2.5 px-3">
                <div className="grid size-[124px] place-items-center rounded-3xl bg-navy shadow-[0_18px_40px_-18px_rgba(20,43,74,0.75)]">
                  <BrandMark className="h-11 brightness-0 invert" />
                </div>
                <p className="text-[15px] font-bold tracking-tight text-navy">TO HELP</p>
                <p className="-mt-1 text-[11px] font-medium tracking-wide text-primary">Penghubung</p>
              </div>

              <Connector flip />
            </div>

            <Node photo="problemHelper" label="Helper" role="Punya keterampilan" icon={Briefcase} />
          </div>
        </div>

        {/* Three opportunities ------------------------------------------ */}
        <div className="mt-7 grid flex-1 grid-cols-3 gap-6">
          {OPPORTUNITIES.map(({ icon: Icon, title, body }, i) => (
            <article key={title} className="flex flex-col justify-center rounded-xl border border-mist bg-white px-7 py-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/8 text-primary">
                  <Icon className="size-[19px]" strokeWidth={2.2} aria-hidden />
                </span>
                <span className="text-[12px] font-bold tabular-nums text-primary/40">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-[22px] font-bold tracking-tight text-navy">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-muted">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </SlideRoot>
  )
}
