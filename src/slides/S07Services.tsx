import { Bike, Brush, Camera, GraduationCap, Laptop, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Eyebrow, Headline, SlideRoot } from '../components/Slide'
import type { PhotoName } from '../data/photos'

type Service = {
  icon: LucideIcon
  title: string
  examples: string
  photo: PhotoName
}

const SERVICES: Service[] = [
  { icon: Brush, title: 'Home Services', examples: 'Bersih rumah · Laundry · Setrika · Masak', photo: 'serviceHome' },
  { icon: Bike, title: 'Delivery & Errands', examples: 'Kurir dokumen · Titip belanja · Antar barang', photo: 'serviceDelivery' },
  { icon: GraduationCap, title: 'Education', examples: 'Les privat · Mengaji · Persiapan ujian', photo: 'serviceEducation' },
  { icon: Laptop, title: 'Digital Services', examples: 'Desain grafis · Admin medsos · Entri data', photo: 'serviceDigital' },
  { icon: Camera, title: 'Creative Services', examples: 'Fotografi · Videografi · Dekorasi acara', photo: 'serviceCreative' },
  { icon: Wrench, title: 'Repair & Maintenance', examples: 'Servis AC · Listrik · Ledeng · Elektronik', photo: 'serviceRepair' },
]

export function S07Services() {
  return (
    <SlideRoot tone="navy">
      <div className="flex size-full flex-col px-[80px] pt-[54px] pb-[46px]">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="mb-4" accent="text-accent">
              06 · Our Services
            </Eyebrow>
            <Headline className="text-white" size="md">
              One Platform, Multiple Possibilities.
            </Headline>
          </div>
          <p className="max-w-[320px] pb-1.5 text-right text-[15px] leading-relaxed text-white/50">
            Enam kategori awal yang dirancang mengikuti kebutuhan nyata rumah tangga dan UMKM.
          </p>
        </div>

        <div className="mt-8 grid flex-1 grid-cols-3 grid-rows-2 gap-5">
          {SERVICES.map(({ icon: Icon, title, examples, photo }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl ring-1 ring-white/10"
            >
              <Photo name={photo} className="absolute inset-0 size-full transition-transform duration-700 group-hover:scale-105" />
              <div className="scrim-bottom absolute inset-0" />

              <span className="absolute top-5 left-5 grid size-11 place-items-center rounded-xl bg-white/12 text-white backdrop-blur-md ring-1 ring-white/20">
                <Icon className="size-5" strokeWidth={2.1} aria-hidden />
              </span>

              <div className="absolute inset-x-5 bottom-5">
                <h3 className="text-[23px] leading-tight font-bold tracking-tight text-white">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-snug text-white/65">{examples}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-7 text-center text-[20px] font-medium text-accent-soft/80">
          From everyday assistance to professional expertise.
        </p>
      </div>
    </SlideRoot>
  )
}
