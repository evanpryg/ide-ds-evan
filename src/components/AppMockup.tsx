import {
  BadgeCheck,
  Bike,
  Brush,
  GraduationCap,
  Laptop,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Wrench,
} from 'lucide-react'
import { BrandMark } from './Brand'

/**
 * An original TO HELP interface concept, drawn entirely in markup.
 *
 * Nothing here is a screenshot of an existing marketplace — it exists so the
 * audience can picture the product, and is explicitly labelled as a concept.
 */

const CATEGORIES = [
  { icon: Brush, label: 'Rumah' },
  { icon: Bike, label: 'Kurir' },
  { icon: GraduationCap, label: 'Les' },
  { icon: Laptop, label: 'Digital' },
  { icon: Wrench, label: 'Servis' },
]

const HELPERS = [
  { name: 'Rina Ayu', service: 'Bersih rumah · 3 jam', rating: '4.9', jobs: 182, price: 'Rp120rb', tint: 'from-[#2878D0] to-[#5BA6F5]', initials: 'RA' },
  { name: 'Bagus P.', service: 'Servis AC & kulkas', rating: '4.8', jobs: 96, price: 'Rp150rb', tint: 'from-[#17A398] to-[#4CC9B0]', initials: 'BP' },
  { name: 'Dewi S.', service: 'Desain logo UMKM', rating: '5.0', jobs: 64, price: 'Rp300rb', tint: 'from-[#1F63AE] to-[#2878D0]', initials: 'DS' },
]

/** Shared phone chrome. */
function PhoneFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative w-[310px] shrink-0 rounded-[40px] border-[7px] border-[#0b1726] bg-[#0b1726] shadow-[0_40px_80px_-28px_rgba(5,14,28,0.75)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[33px] bg-light">
        {/* status bar */}
        <div className="flex items-center justify-between bg-white px-5 pt-3 pb-1 text-[10px] font-semibold text-navy">
          <span className="tabular-nums">09:41</span>
          <div className="absolute left-1/2 top-[7px] h-[18px] w-[86px] -translate-x-1/2 rounded-full bg-[#0b1726]" />
          <div className="flex items-center gap-1" aria-hidden>
            <span className="h-[7px] w-[3px] rounded-sm bg-navy/35" />
            <span className="h-[9px] w-[3px] rounded-sm bg-navy/55" />
            <span className="h-[11px] w-[3px] rounded-sm bg-navy" />
            <span className="ml-1 h-[9px] w-[16px] rounded-[3px] border border-navy/50 p-[1.5px]">
              <span className="block h-full w-2/3 rounded-[1px] bg-navy" />
            </span>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

/** Customer-facing discovery screen. */
export function AppMockupDiscover({ className = '' }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="bg-white px-5 pt-2 pb-5">
        <div className="flex items-center justify-between">
          <BrandMark className="h-5" />
          <div className="flex items-center gap-1 text-[10px] font-medium text-slate-muted">
            <MapPin className="size-3 text-primary" strokeWidth={2.4} aria-hidden />
            Sidoarjo
          </div>
        </div>

        <p className="mt-4 text-[20px] leading-tight font-bold tracking-tight text-navy">
          Mau dibantu
          <br />
          apa hari ini?
        </p>

        <div className="mt-3 flex items-center gap-2 rounded-xl border border-mist bg-light px-3 py-2.5">
          <Search className="size-4 text-primary" strokeWidth={2.4} aria-hidden />
          <span className="text-[11px] text-slate-muted">Cari jasa, misal “bersih rumah”</span>
          <SlidersHorizontal className="ml-auto size-3.5 text-slate-muted" aria-hidden />
        </div>

        <div className="mt-4 flex justify-between">
          {CATEGORIES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex w-[48px] flex-col items-center gap-1.5">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/8 ring-1 ring-primary/12">
                <Icon className="size-[17px] text-primary" strokeWidth={2} aria-hidden />
              </span>
              <span className="text-[9px] font-medium text-slate-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 bg-light px-5 pt-4 pb-6">
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] font-bold text-navy">Helper di dekatmu</span>
          <span className="text-[9px] font-medium text-primary">Lihat semua</span>
        </div>

        {HELPERS.map((helper) => (
          <div
            key={helper.name}
            className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-[0_2px_10px_-4px_rgba(20,43,74,0.16)]"
          >
            <span
              className={`flex size-10 items-center justify-center rounded-xl bg-gradient-to-br ${helper.tint} text-[11px] font-bold text-white`}
            >
              {helper.initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="truncate text-[11px] font-bold text-navy">{helper.name}</span>
                <BadgeCheck className="size-3 shrink-0 text-primary" strokeWidth={2.4} aria-hidden />
              </div>
              <p className="truncate text-[9.5px] text-slate-muted">{helper.service}</p>
              <div className="mt-0.5 flex items-center gap-1 text-[9px] text-slate-muted">
                <Star className="size-2.5 fill-[#F5A623] text-[#F5A623]" aria-hidden />
                <span className="font-semibold text-navy">{helper.rating}</span>
                <span>· {helper.jobs} pesanan</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-bold text-navy">{helper.price}</p>
              <p className="text-[8.5px] text-slate-muted">mulai</p>
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  )
}

/** Helper-facing earnings screen. */
export function AppMockupHelper({ className = '' }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="bg-navy px-5 pt-3 pb-6 text-white">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-accent-soft/80">Dasbor Helper</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[8.5px] font-semibold text-accent-soft">
            Terverifikasi
          </span>
        </div>
        <p className="mt-3 text-[10px] text-accent-soft/70">Penghasilan bulan ini</p>
        <p className="text-[30px] leading-none font-bold tracking-tight tabular-nums">Rp 2.450.000</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            ['18', 'Selesai'],
            ['4.9', 'Rating'],
            ['96%', 'Respons'],
          ].map(([value, label]) => (
            <div key={label} className="rounded-xl bg-white/8 px-2 py-2 text-center">
              <p className="text-[13px] font-bold tabular-nums">{value}</p>
              <p className="text-[8.5px] text-accent-soft/70">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 bg-light px-5 pt-4 pb-6">
        <span className="text-[11px] font-bold text-navy">Permintaan masuk</span>
        {[
          { title: 'Bersih rumah 2 kamar', when: 'Hari ini · 14.00', area: 'Waru, Sidoarjo', fee: 'Rp120rb' },
          { title: 'Antar dokumen', when: 'Besok · 09.00', area: 'Gubeng, Surabaya', fee: 'Rp45rb' },
        ].map((job) => (
          <div key={job.title} className="rounded-2xl bg-white p-3 shadow-[0_2px_10px_-4px_rgba(20,43,74,0.16)]">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold text-navy">{job.title}</p>
                <p className="text-[9px] text-slate-muted">{job.when}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[9px] text-slate-muted">
                  <MapPin className="size-2.5 text-primary" aria-hidden />
                  {job.area}
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-primary">{job.fee}</span>
            </div>
            <div className="mt-2.5 flex gap-2">
              <span className="flex-1 rounded-lg bg-primary py-1.5 text-center text-[9.5px] font-semibold text-white">
                Terima
              </span>
              <span className="rounded-lg border border-mist px-3 py-1.5 text-[9.5px] font-semibold text-slate-muted">
                Nanti
              </span>
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  )
}
