import { Coins, Search, Sparkles, UserPlus } from 'lucide-react'
import { Photo } from '../components/Photo'
import { AppMockupDiscover } from '../components/AppMockup'
import { Eyebrow, SlideRoot } from '../components/Slide'

const PILLARS = [
  {
    icon: Search,
    title: 'Find Help',
    body: 'Masyarakat dapat menemukan layanan sesuai kebutuhan — dari pekerjaan rumah tangga hingga keahlian profesional.',
  },
  {
    icon: UserPlus,
    title: 'Offer Services',
    body: 'Siapa pun yang memiliki keterampilan dapat menawarkan jasanya, tanpa harus memiliki toko atau kantor.',
  },
  {
    icon: Coins,
    title: 'Create Income',
    body: 'Membuka peluang memperoleh penghasilan dari keterampilan yang sudah dimiliki hari ini.',
  },
]

export function S04Solution() {
  return (
    <SlideRoot tone="navy">
      {/* Photographic field on the right, fading into the navy surface */}
      <div className="absolute inset-y-0 right-0 w-[46%]">
        <Photo name="solutionMobile" className="size-full opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/55" />
      </div>
      <div className="absolute -top-32 -left-24 size-[460px] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative z-10 flex size-full items-center gap-14 px-[80px] py-[56px]">
        <div className="flex-1">
          <Eyebrow className="mb-5" accent="text-accent">
            03 · Our Solution
          </Eyebrow>

          <h2 className="text-display text-[62px] text-white">
            Introducing <span className="text-accent">TO HELP</span>.
          </h2>
          <p className="mt-4 text-[23px] font-medium text-accent-soft/85">
            One platform. Endless ways to help.
          </p>

          <div className="mt-9 space-y-5">
            {PILLARS.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex gap-4 rounded-xl border border-white/8 bg-white/4 px-6 py-5 backdrop-blur-sm"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="size-5" strokeWidth={2.2} aria-hidden />
                </span>
                <div>
                  <h3 className="text-[19px] font-bold tracking-tight text-white">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/60">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-7 flex items-center gap-2 text-[14px] text-white/45">
            <Sparkles className="size-4 text-accent/70" strokeWidth={2} aria-hidden />
            Menggabungkan marketplace jasa digital dengan layanan offline sehari-hari.
          </p>
        </div>

        {/* Product concept ------------------------------------------------ */}
        <div className="relative flex shrink-0 flex-col items-center">
          <AppMockupDiscover />
          <p className="mt-5 max-w-[280px] text-center text-[11.5px] leading-relaxed text-white/40">
            Konsep antarmuka TO HELP — dirancang khusus untuk presentasi ini dan belum merupakan
            produk yang beroperasi.
          </p>
        </div>
      </div>
    </SlideRoot>
  )
}
