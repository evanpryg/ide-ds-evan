import { asset } from '../lib/asset'

export type Photo = {
  /** File name inside public/images, without extension. */
  key: string
  /** Alt text, also used as the caption in PHOTO_CREDITS.md. */
  alt: string
  /** Unsplash photographer handle. */
  author: string
  /** Photographer's display name, as shown on their Unsplash profile. */
  authorName: string
  /** Unsplash photo id, kept so the source can always be traced back. */
  unsplashId: string
  /** Default object-position, tuned per photo so faces are never cropped out. */
  position?: string
}

/**
 * Every photograph used in the deck. All files are stored locally in
 * `public/images/` so the deck never depends on an external image host.
 *
 * Source: Unsplash (https://unsplash.com), Unsplash License — free to use for
 * commercial and non-commercial purposes, no permission needed.
 * Full attribution lives in PHOTO_CREDITS.md.
 */
export const PHOTOS = {
  cover: {
    key: 'cover-collaboration',
    alt: 'Sekelompok orang menyatukan tangan di tengah lingkaran',
    author: 'hannahbusing',
    authorName: 'Hannah Busing',
    unsplashId: 'photo-1582213782179-e0d53f98f2ca',
    position: '50% 55%',
  },
  problemCustomer: {
    key: 'problem-customer',
    alt: 'Seorang perempuan mencari layanan melalui ponsel di ruang tamu',
    author: 'silverkblack',
    authorName: 'Vitaly Gariev',
    unsplashId: 'photo-1758598304346-1b01479f681a',
    position: '55% 40%',
  },
  problemHelper: {
    key: 'problem-helper',
    alt: 'Pekerja mandiri mengayuh gerobak di jalan ramai di Indonesia',
    author: 'fikrirasyid',
    authorName: 'Fikri Rasyid',
    unsplashId: 'photo-1527965408463-82ae0731825c',
    position: '50% 45%',
  },
  opportunityMarket: {
    key: 'opportunity-market',
    alt: 'Pembeli dan penjual berinteraksi di pasar tradisional',
    author: 'mzynasx',
    authorName: 'Yazid N',
    unsplashId: 'photo-1694884443156-11383e30fa4b',
    position: '50% 45%',
  },
  solutionMobile: {
    key: 'solution-mobile',
    alt: 'Seseorang menggunakan ponsel pintar di tepi jalan',
    author: 'donguyenkhanhs',
    authorName: 'Khanh Do',
    unsplashId: 'photo-1764072391674-3922b8b5561a',
    position: '45% 40%',
  },
  journeyCustomer: {
    key: 'howitworks-customer',
    alt: 'Seorang perempuan memesan layanan melalui ponsel sambil tersenyum',
    author: 'silverkblack',
    authorName: 'Vitaly Gariev',
    unsplashId: 'photo-1758273705884-d3917949d6f0',
    position: '50% 35%',
  },
  journeyHelper: {
    key: 'howitworks-helper',
    alt: 'Pelaku usaha menerima pesanan melalui telepon sambil bekerja di studionya',
    author: 'silverkblack',
    authorName: 'Vitaly Gariev',
    unsplashId: 'photo-1753162657634-454a046ea091',
    position: '50% 40%',
  },
  serviceHome: {
    key: 'service-home-cleaning',
    alt: 'Petugas kebersihan membawa peralatan menaiki tangga rumah',
    author: 'josuemichelphotography',
    authorName: 'Josue Michel',
    unsplashId: 'photo-1646980241033-cd7abda2ee88',
    position: '50% 45%',
  },
  serviceDelivery: {
    key: 'service-delivery',
    alt: 'Kurir mengendarai motor membawa kotak pengiriman',
    author: 'lucian_alexe',
    authorName: 'Lucian Alexe',
    unsplashId: 'photo-1572195577046-2f25894c06fc',
    position: '52% 78%',
  },
  serviceEducation: {
    key: 'service-education',
    alt: 'Guru mendampingi seorang anak belajar di meja belajar',
    author: 'sofatutor',
    authorName: 'sofatutor',
    unsplashId: 'photo-1629360021730-3d258452c425',
    position: '50% 40%',
  },
  serviceDigital: {
    key: 'service-digital',
    alt: 'Desainer bekerja dengan tablet gambar dan laptop',
    author: 'themephotos',
    authorName: 'Theme Photos',
    unsplashId: 'photo-1572044162444-ad60f128bdea',
    position: '50% 50%',
  },
  serviceCreative: {
    key: 'service-creative',
    alt: 'Fotografer mengambil gambar di tengah kota',
    author: 'jakobowens1',
    authorName: 'Jakob Owens',
    unsplashId: 'photo-1493863641943-9b68992a8d07',
    position: '50% 40%',
  },
  serviceRepair: {
    key: 'service-repair',
    alt: 'Teknisi memperbaiki peralatan menggunakan perkakas listrik',
    author: 'drpanga',
    authorName: 'Azhar Munir Din',
    unsplashId: 'photo-1610259998914-d1b9afe0dc55',
    position: '50% 45%',
  },
  trustHandshake: {
    key: 'trust-handshake',
    alt: 'Dua orang berjabat tangan setelah menyepakati pekerjaan',
    author: 'cytonn_photography',
    authorName: 'Cytonn Photography',
    unsplashId: 'photo-1521791136064-7986c2920216',
    position: '50% 50%',
  },
  impactLocalEconomy: {
    key: 'impact-local-economy',
    alt: 'Pedagang perempuan melayani pembeli di warung kaki lima',
    author: 'mahendra_putra',
    authorName: 'Mahendra Putra',
    unsplashId: 'photo-1662224694905-b50b07d86add',
    position: '50% 50%',
  },
  impactCommunity: {
    key: 'impact-community',
    alt: 'Empat orang berangkulan menatap matahari terbenam',
    author: 'helenalopesph',
    authorName: 'Helena Lopes',
    unsplashId: 'photo-1511632765486-a01980e01a18',
    position: '50% 45%',
  },
  implementationTeam: {
    key: 'implementation-team',
    alt: 'Tim berdiskusi merancang produk di depan laptop',
    author: 'anniespratt',
    authorName: 'Annie Spratt',
    unsplashId: 'photo-1522071901873-411886a10004',
    position: '50% 45%',
  },
  implementationCommunity: {
    key: 'implementation-community',
    alt: 'Warga berkumpul di sekitar warung makan di sebuah kota di Indonesia',
    author: 'handyanjaya',
    authorName: 'Damar Handyanjaya',
    unsplashId: 'photo-1622572771591-6ca7813cc39d',
    position: '50% 55%',
  },
  closing: {
    key: 'closing-together',
    alt: 'Banyak tangan bertemu di tengah sebagai tanda kebersamaan',
    author: 'camylla93',
    authorName: 'Camylla Battani',
    unsplashId: 'photo-1542323228-002ac256e7b8',
    position: '50% 50%',
  },
} satisfies Record<string, Photo>

export type PhotoName = keyof typeof PHOTOS

export const photoUrl = (name: PhotoName) => asset(`images/${PHOTOS[name].key}.jpg`)
export const logoUrl = () => asset('images/tohelp-logo.jpg')
