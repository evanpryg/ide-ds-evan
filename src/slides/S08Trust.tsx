import { Info, ScrollText, ShieldCheck, Star, Wallet } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Eyebrow, Headline, PhotoCaption, SlideRoot } from '../components/Slide'

const MECHANISMS = [
  {
    icon: ShieldCheck,
    title: 'Identity Verification',
    body: 'Verifikasi identitas helper sebelum dapat menawarkan layanan, agar setiap pihak tahu dengan siapa ia berurusan.',
  },
  {
    icon: Star,
    title: 'Rating & Reviews',
    body: 'Penilaian terbuka setelah pekerjaan selesai, sehingga reputasi terbangun dari rekam jejak yang nyata.',
  },
  {
    icon: Wallet,
    title: 'Protected Transactions',
    body: 'Pembayaran ditahan platform dan diteruskan setelah pekerjaan dikonfirmasi selesai oleh kedua pihak.',
  },
  {
    icon: ScrollText,
    title: 'Dispute Resolution',
    body: 'Kanal penyelesaian sengketa dengan tahapan yang jelas bila hasil pekerjaan tidak sesuai kesepakatan.',
  },
]

export function S08Trust() {
  return (
    <SlideRoot tone="light">
      <div className="flex size-full">
        {/* Photographic column ------------------------------------------- */}
        <div className="relative w-[40%] shrink-0 overflow-hidden">
          <Photo name="trustHandshake" className="size-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/25 to-navy-deep/10" />
          <div className="absolute inset-x-11 bottom-12">
            <p className="text-[27px] leading-tight font-bold tracking-tight text-white">
              Kepercayaan adalah
              <br />
              produk utamanya.
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/65">
              Tanpa rasa aman, sebuah transaksi jasa tidak akan pernah terjadi dua kali.
            </p>
          </div>
          <PhotoCaption>Foto: Cytonn Photography / Unsplash</PhotoCaption>
        </div>

        {/* Mechanisms ----------------------------------------------------- */}
        <div className="flex flex-1 flex-col px-[62px] pt-[62px] pb-[46px]">
          <Eyebrow className="mb-4">07 · Trust &amp; Safety</Eyebrow>
          <Headline className="text-navy" size="sm">
            Making Every Connection Safer.
          </Headline>

          <div className="mt-9 grid flex-1 content-center grid-cols-2 gap-x-7 gap-y-6">
            {MECHANISMS.map(({ icon: Icon, title, body }, i) => (
              <article key={title} className="flex h-[196px] flex-col rounded-xl border border-mist bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary/8 text-primary">
                    <Icon className="size-[21px]" strokeWidth={2.1} aria-hidden />
                  </span>
                  <span className="text-[12px] font-bold tabular-nums text-mist">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-[19px] font-bold tracking-tight text-navy">{title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-slate-muted">{body}</p>
              </article>
            ))}
          </div>

          <div className="mt-7 flex items-start gap-3 rounded-xl border border-primary/15 bg-primary/5 px-6 py-4">
            <Info className="mt-0.5 size-[18px] shrink-0 text-primary" strokeWidth={2.2} aria-hidden />
            <p className="text-[14px] leading-relaxed text-ink/75">
              <span className="font-semibold text-navy">Catatan:</span> keempat mekanisme di atas
              merupakan rancangan sistem keamanan pada tahap konsep. Penerapannya memerlukan kajian
              lanjutan, pengembangan teknis, serta kepatuhan terhadap ketentuan yang berlaku.
            </p>
          </div>
        </div>
      </div>
    </SlideRoot>
  )
}
