import { Sparkles } from 'lucide-react'
import { Eyebrow, Headline, SlideRoot } from '../components/Slide'

/** Open unemployment rate by age group, BPS Sakernas August 2026. */
const BY_AGE = [
  { label: '15–24 tahun', value: 17.5, focus: true },
  { label: 'Nasional (semua umur)', value: 4.75, focus: false },
  { label: '25–59 tahun', value: 2.78, focus: false },
  { label: '60 tahun ke atas', value: 1.44, focus: false },
]
const MAX = 17.5

const percent = (value: number) => `${value.toFixed(2).replace('.', ',')}%`

const CONTEXT = [
  {
    value: '57,93%',
    title: 'bekerja di sektor informal',
    body: '85,73 juta orang, termasuk yang berusaha sendiri dan pekerja bebas.',
  },
  {
    value: '5,42%',
    title: 'pengangguran terbuka Sidoarjo',
    body: 'Sudah turun dari 5,75%, tetapi masih di atas rata-rata nasional.',
  },
]

export function S02Background() {
  return (
    <SlideRoot tone="light">
      <div className="flex size-full flex-col px-[80px] pt-[54px] pb-[34px]">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="mb-4">01 · Latar Belakang</Eyebrow>
            <Headline className="text-navy" size="md">
              Young Talent, Narrow Doors.
            </Headline>
          </div>
          <p className="max-w-[360px] pb-1.5 text-right text-[15px] leading-relaxed text-slate-muted">
            Anak muda paling sulit menembus pasar kerja, saat AI mulai mengubah jenis pekerjaan.
          </p>
        </div>

        <div className="mt-7 flex flex-1 gap-6">
          {/* Youth unemployment ------------------------------------------ */}
          <article className="flex w-[640px] shrink-0 flex-col rounded-2xl bg-white p-9 ring-1 ring-mist">
            <div className="flex items-center gap-6">
              <p className="text-display text-[96px] text-primary">17,50%</p>
              <p className="text-[17px] leading-snug text-ink/80">
                <span className="font-bold text-navy">Pengangguran usia 15–24 tahun</span>, hampir 3,7
                kali rata-rata nasional. Naik dari 16,89% setahun sebelumnya.
              </p>
            </div>

            <p className="mt-8 border-t border-mist pt-6 text-[15px] font-semibold text-navy">
              Tingkat pengangguran terbuka menurut umur, Agustus 2026
            </p>
            <ul className="mt-3 flex flex-1 flex-col justify-evenly">
              {BY_AGE.map(({ label, value, focus }) => (
                <li key={label} className="flex items-center gap-4" title={`${label}: ${percent(value)}`}>
                  <span className="w-[160px] shrink-0 text-[14.5px] text-slate-muted">{label}</span>
                  <span className="flex flex-1 items-center gap-3 border-l border-ink/15">
                    <span
                      className={`h-[30px] rounded-r-[4px] ${focus ? 'bg-primary' : 'bg-[#aab6c8]'}`}
                      style={{ width: `${(value / MAX) * 82}%` }}
                    />
                    <span className="text-[14px] font-bold text-navy tabular-nums">{percent(value)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* Context ------------------------------------------------------ */}
          <div className="flex flex-1 flex-col gap-4">
            {CONTEXT.map(({ value, title, body }) => (
              <article key={title} className="flex flex-1 items-center gap-7 rounded-2xl bg-white px-8 ring-1 ring-mist">
                <p className="text-display w-[190px] shrink-0 text-[48px] text-navy">{value}</p>
                <div>
                  <h3 className="text-[18px] font-bold tracking-tight text-navy">{title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-slate-muted">{body}</p>
                </div>
              </article>
            ))}

            <article className="rounded-2xl bg-navy px-8 py-6 text-white">
              <p className="flex items-center gap-2 text-[14px] font-semibold text-accent">
                <Sparkles className="size-4" strokeWidth={2.2} aria-hidden />
                Masa depan kerja (global)
              </p>
              <div className="mt-4 grid grid-cols-3 gap-5">
                {[
                  ['170 jt', 'pekerjaan baru hingga 2030, dari berbagai tren termasuk AI'],
                  ['92 jt', 'pekerjaan diproyeksikan tergeser pada periode yang sama'],
                  ['6,1%', 'pekerjaan usia 15–29 tahun berada di kelompok paling terpapar AI'],
                ].map(([value, label]) => (
                  <div key={value}>
                    <p className="text-display text-[36px]">{value}</p>
                    <p className="mt-2 text-[12.5px] leading-snug text-white/65">{label}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>

        <p className="mt-5 text-[19px] leading-snug font-semibold text-navy">
          AI bukan sekadar menghapus pekerjaan, tetapi mengubahnya.{' '}
          <span className="text-primary">
            Anak muda perlu jalan cepat mengubah keterampilan menjadi penghasilan.
          </span>
        </p>
        <p className="mt-3 text-[11px] leading-relaxed text-slate-muted">
          Sumber: BPS, BRS No. 113/11/Th. XXIX (5 November 2026) · BPS Kab. Sidoarjo (16 November
          2026), dikutip Suara Desa · WEF, Future of Jobs Report 2025 · ILO, Global Employment Trends
          for Youth 2026.
        </p>
      </div>
    </SlideRoot>
  )
}
