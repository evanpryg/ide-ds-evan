# TO HELP — Interactive Pitch Deck

> **Help is just one click away.**
> Connecting People. Creating Opportunities.

Web-based pitch deck untuk memperkenalkan **TO HELP**, sebuah konsep platform marketplace
jasa yang menghubungkan orang yang **membutuhkan bantuan** (Customer) dengan orang yang
**memiliki keterampilan** (Helper) — untuk layanan online maupun offline.

Dipresentasikan dalam program **Training of Trainers (ToT)** oleh
**Moh. Evan Prayoga, S.Pd.** — Trainer, Training of Trainers Program.

> **Catatan penting:** ini adalah presentasi **konsep dan prototipe ide**. TO HELP belum
> merupakan platform yang beroperasi. Mockup antarmuka pada Slide 05 dibuat khusus untuk
> presentasi ini dengan kode, bukan tangkapan layar produk mana pun.

---

## Daftar slide

| # | Slide | Inti pesan |
| --- | --- | --- |
| 01 | Cover | Connecting People. Creating Opportunities. |
| 02 | Latar Belakang | Data pengangguran muda, sektor informal, dan AI |
| 03 | The Problem | Dua sisi kebutuhan yang belum terhubung |
| 04 | The Opportunity | TO HELP sebagai jembatan antara kebutuhan dan keterampilan |
| 05 | Our Solution | Find Help · Offer Services · Create Income |
| 06 | How It Works | Alur Customer dan alur Helper |
| 07 | Our Services | Enam kategori layanan awal |
| 08 | Trust & Safety | Rancangan mekanisme kepercayaan dan keamanan |
| 09 | Expected Impact | Dampak sosial-ekonomi dan keterkaitan SDGs |
| 10 | Implementation Strategy | Roadmap empat fase, target Sidoarjo & Surabaya |
| 11 | Closing | Everyone needs help. Everyone has something to offer. |

---

## Teknologi

| Komponen | Pilihan |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 (plugin `@tailwindcss/vite`) |
| Ikon | Lucide React |
| Animasi | Framer Motion |
| Hosting | GitHub Pages (via GitHub Actions) |

Tidak memerlukan backend maupun database. Seluruh aset, termasuk foto, disajikan secara statis.

---

## Menjalankan secara lokal

Prasyarat: **Node.js 20 atau lebih baru** dan npm.

```bash
# 1. Pasang dependency
npm install

# 2. Jalankan dev server
npm run dev
```

Buka `http://localhost:5173` di browser.

### Perintah lain

| Perintah | Kegunaan |
| --- | --- |
| `npm run build` | Build produksi ke folder `dist/` |
| `npm run preview` | Menayangkan hasil build secara lokal |
| `npm run typecheck` | Pemeriksaan TypeScript tanpa emit |
| `npm run lint` | Menjalankan oxlint |
| `npm run prepare:logo` | Membuat ulang logo transparan, simbol, dan favicon dari `tohelp-logo.jpg` |
| `npm run credits` | Membuat ulang `PHOTO_CREDITS.md` dari `src/data/photos.ts` |

---

## Navigasi presentasi

| Tombol | Fungsi |
| --- | --- |
| `→` / `Page Down` | Slide berikutnya |
| `Spasi` | Slide berikutnya |
| `←` / `Page Up` | Slide sebelumnya |
| `Home` | Slide pertama |
| `End` | Slide terakhir |
| `1` – `9`, `0` | Lompat ke slide 1–10 (slide 11 dengan `End`) |
| `O` | Buka / tutup daftar slide (overview) |
| `F` | Masuk / keluar mode layar penuh |
| `Esc` | Tutup daftar slide |

Tersedia pula tombol navigasi di sudut kanan bawah, progress bar di bagian atas, serta
**geser kiri/kanan** pada perangkat sentuh. Pintasan keyboard otomatis dinonaktifkan ketika
fokus berada di dalam kolom input.

---

## Deployment ke GitHub Pages

Deployment berjalan otomatis melalui GitHub Actions — tidak menggunakan Vercel maupun Netlify.

Repository: **[evanpryg/ide-ds-evan](https://github.com/evanpryg/ide-ds-evan)**
Situs: **https://evanpryg.github.io/ide-ds-evan/**

### Langkah sekali saja

1. **Aktifkan GitHub Pages**: buka repository → **Settings** → **Pages** →
   pada **Source**, pilih **GitHub Actions**. Langkah ini hanya perlu dilakukan satu kali;
   tanpanya workflow akan gagal pada tahap *Deploy*.

2. Selesai. Setiap `push` ke branch `main` memicu build dan deploy otomatis.

### Memperbarui presentasi

```bash
git add .
git commit -m "perbarui slide"
git push
```

Proses build berjalan di GitHub Actions dan dapat dipantau pada tab **Actions**.

### Base path otomatis

`vite.config.ts` menentukan `base` secara otomatis:

- Pada GitHub Actions, base diambil dari variabel `GITHUB_REPOSITORY`, sehingga menjadi
  `/<nama-repo>/` — **tidak perlu mengedit apa pun** meskipun nama repository diganti.
- Untuk repository user/organisasi (`<username>.github.io`), base menjadi `/`.
- Untuk **custom domain**, jalankan build dengan `BASE_PATH=/`:

  ```bash
  BASE_PATH=/ npm run build
  ```

Berkas `public/.nojekyll` disertakan agar GitHub Pages menyajikan seluruh aset apa adanya
tanpa diproses Jekyll.

---

## Struktur proyek

```
.
├── .github/workflows/deploy.yml   # Build + deploy otomatis ke GitHub Pages
├── public/
│   ├── .nojekyll
│   ├── favicon.svg                # Dihasilkan dari logo
│   └── images/                    # 19 foto + aset logo (seluruhnya lokal)
├── scripts/
│   ├── prepare-logo.cjs           # Logo transparan, simbol, favicon
│   └── generate-photo-credits.cjs # Menulis PHOTO_CREDITS.md
├── src/
│   ├── components/
│   │   ├── AppMockup.tsx          # Mockup antarmuka TO HELP (dibuat dengan kode)
│   │   ├── Brand.tsx              # Logo lockup, simbol, wordmark
│   │   ├── Deck.tsx               # Shell presentasi: navigasi, progress, overview
│   │   ├── Photo.tsx              # Foto dengan fallback bila gagal dimuat
│   │   ├── Slide.tsx              # Primitif layout slide + ukuran kanvas
│   │   └── SlideThumb.tsx         # Thumbnail live untuk overview
│   ├── data/photos.ts             # Registry foto: berkas, alt, fotografer, sumber
│   ├── hooks/useDeckNavigation.ts # Navigasi, pintasan keyboard, fullscreen
│   ├── slides/                    # S01Cover.tsx … S11Closing.tsx + index.ts
│   ├── index.css                  # Design tokens Tailwind + utilitas kustom
│   └── App.tsx
├── PHOTO_CREDITS.md               # Atribusi seluruh foto (dihasilkan otomatis)
└── vite.config.ts
```

### Catatan arsitektur

Setiap slide digambar pada kanvas tetap **1600 × 900** (rasio 16:9). `Deck.tsx` menskalakan
kanvas tersebut agar pas dengan viewport, sehingga tata letak satu slide cukup disusun
sekali dan tampil identik di laptop, proyektor, maupun layar 4K.

---

## Design system

| Token | Nilai |
| --- | --- |
| Navy | `#142B4A` |
| Navy deep | `#0D1D33` |
| Primary Blue | `#2878D0` |
| Accent | `#5BA6F5` |
| Light background | `#F7F9FC` |
| White | `#FFFFFF` |
| Typeface | Inter |

Token didefinisikan sebagai CSS variables pada blok `@theme` di `src/index.css`.

---

## Foto dan lisensi

Seluruh **19 foto** bersumber dari [Unsplash](https://unsplash.com) di bawah
[Unsplash License](https://unsplash.com/license), dan disimpan secara lokal di
`public/images/` agar presentasi tidak bergantung pada host eksternal saat ditayangkan.

Daftar lengkap fotografer dan tautan sumber: **[PHOTO_CREDITS.md](PHOTO_CREDITS.md)**.

Mengganti sebuah foto:

1. Letakkan berkas baru di `public/images/`.
2. Perbarui entri terkait di `src/data/photos.ts` (berkas, alt, fotografer, id sumber).
3. Jalankan `npm run credits`.

---

## Sumber data (Slide 02)

| Angka | Sumber |
| --- | --- |
| TPT menurut umur, TPT nasional, sektor informal | [BPS, Keadaan Ketenagakerjaan Indonesia Agustus 2026, BRS No. 113/11/Th. XXIX](https://cdn.gnfi.net/goodstats/uploads/publications/files/2026/11/10/kondisi-ketenagakerjaan-indonesia-agustus-2026-YZBKHV4BWW.pdf) (salinan di GNFI) |
| TPT Sidoarjo | BPS Kab. Sidoarjo, [dikutip Suara Desa](https://suaradesa.co/daerah/pengangguran-sidoarjo-turun-jadi-542-persen-35-persen-pekerja-masih-di-sektor-informal/) (belum dicek ke dokumen asli BPS) |
| 170 juta / 92 juta pekerjaan hingga 2030 | [WEF, Future of Jobs Report 2025](https://www.weforum.org/publications/the-future-of-jobs-report-2025/) |
| 6,1% pekerjaan usia 15–29 paling terpapar AI | [ILO, Global Employment Trends for Youth 2026](https://www.ilo.org/sites/default/files/2026-08/9789220437612_PDFA_Web_ENG.pdf) |

---

## Lisensi

Kode presentasi ini dibuat untuk keperluan program Training of Trainers.
Hak atas merek, logo, dan gagasan **TO HELP** dimiliki oleh pemilik ide.
Hak atas foto tetap berada pada masing-masing fotografer sebagaimana tercantum di
[PHOTO_CREDITS.md](PHOTO_CREDITS.md).
