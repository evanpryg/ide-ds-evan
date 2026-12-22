/**
 * Regenerates PHOTO_CREDITS.md from src/data/photos.ts, so the credits file can
 * never drift from the photographs the deck actually ships.
 *
 * Run with:  npm run credits
 */
const fs = require('node:fs')
const path = require('node:path')

const SOURCE = path.join('src', 'data', 'photos.ts')
const OUTPUT = 'PHOTO_CREDITS.md'

/** Pull the photo entries out of the TypeScript source with a tolerant parse. */
function readPhotos() {
  const source = fs.readFileSync(SOURCE, 'utf8')
  const body = source.slice(source.indexOf('export const PHOTOS'))
  const entries = []

  const blockPattern = /(\w+):\s*\{([^}]*)\}/g
  let match
  while ((match = blockPattern.exec(body))) {
    const [, slideKey, block] = match
    const field = (name) => (block.match(new RegExp(`${name}:\\s*'([^']*)'`)) || [])[1]
    const key = field('key')
    if (!key) continue
    entries.push({
      slideKey,
      key,
      alt: field('alt'),
      author: field('author'),
      authorName: field('authorName'),
      unsplashId: field('unsplashId'),
    })
  }
  return entries
}

/** Which slides a given image appears on — kept in step with the slide files. */
const USAGE = {
  cover: 'Slide 01 — Cover',
  problemCustomer: 'Slide 03 — The Problem',
  problemHelper: 'Slide 03 — The Problem · Slide 04 — The Opportunity · Slide 09 — Expected Impact',
  opportunityMarket: 'Slide 04 — The Opportunity · Slide 10 — Implementation Strategy',
  solutionMobile: 'Slide 05 — Our Solution',
  journeyCustomer: 'Slide 06 — How It Works',
  journeyHelper: 'Slide 06 — How It Works',
  serviceHome: 'Slide 07 — Our Services',
  serviceDelivery: 'Slide 07 — Our Services',
  serviceEducation: 'Slide 07 — Our Services',
  serviceDigital: 'Slide 07 — Our Services',
  serviceCreative: 'Slide 07 — Our Services',
  serviceRepair: 'Slide 07 — Our Services',
  trustHandshake: 'Slide 08 — Trust & Safety',
  impactLocalEconomy: 'Slide 09 — Expected Impact · Slide 10 — Implementation Strategy',
  impactCommunity: 'Slide 09 — Expected Impact',
  implementationTeam: 'Slide 10 — Implementation Strategy',
  implementationCommunity: 'Slide 09 — Expected Impact · Slide 10 — Implementation Strategy',
  closing: 'Slide 11 — Closing',
}

function main() {
  const photos = readPhotos()

  const rows = photos
    .map((p) => {
      // The canonical Unsplash *page* slug is not derivable from the image id,
      // so we cite the exact CDN URL the file was downloaded from instead of
      // constructing a link that may not resolve.
      const sourceUrl = `https://images.unsplash.com/${p.unsplashId}`
      const profile = `https://unsplash.com/@${p.author}`
      const cells = [
        `\`${p.key}.jpg\``,
        `[${p.authorName}](${profile})`,
        `[\`${p.unsplashId}\`](${sourceUrl})`,
        p.alt,
        USAGE[p.slideKey] ?? '—',
      ]
      return `| ${cells.join(' | ')} |`
    })
    .join('\n')

  const content = `# Photo Credits — TO HELP Pitch Deck

Seluruh foto pada presentasi ini bersumber dari **[Unsplash](https://unsplash.com)** dan
digunakan di bawah **[Unsplash License](https://unsplash.com/license)**.

> Unsplash License: foto dapat diunduh dan digunakan secara gratis, untuk keperluan
> komersial maupun non-komersial, tanpa perlu meminta izin terlebih dahulu. Lisensi ini
> tidak mewajibkan atribusi, namun atribusi tetap dianjurkan — dan karena itu seluruh
> fotografer dicantumkan di bawah ini.
>
> Yang tidak diperbolehkan oleh lisensi: menjual kembali foto dalam bentuk aslinya yang
> tidak dimodifikasi, atau membangun layanan yang menggantikan Unsplash itu sendiri.
> Penggunaan pada presentasi ini tidak termasuk keduanya.

Semua berkas disimpan secara lokal di \`public/images/\` agar presentasi tidak bergantung
pada host gambar eksternal saat ditayangkan.

## Daftar foto

| Berkas | Fotografer | Berkas sumber (Unsplash CDN) | Deskripsi | Digunakan pada |
| --- | --- | --- | --- | --- |
${rows}

## Logo

| Berkas | Keterangan |
| --- | --- |
| \`tohelp-logo.jpg\` | Logo TO HELP yang disediakan oleh pemilik ide. Berkas sumber asli. |
| \`tohelp-logo.png\` | Lockup logo dengan latar transparan, diturunkan dari berkas sumber. |
| \`tohelp-mark.png\` | Simbol dua tangan tanpa wordmark, diturunkan dari berkas sumber. |
| \`favicon.svg\` | Favicon berbasis simbol logo. |

Ketiga berkas turunan dihasilkan oleh \`scripts/prepare-logo.cjs\` (\`npm run prepare:logo\`).

## Catatan penggunaan

1. Jangan menghapus atribusi pada berkas ini meskipun lisensi tidak mewajibkannya.
2. Bila sebuah foto diganti, perbarui \`src/data/photos.ts\` lalu jalankan \`npm run credits\`
   agar berkas ini ikut diperbarui.
3. Mockup antarmuka TO HELP pada Slide 04 dibuat sepenuhnya dengan kode
   (\`src/components/AppMockup.tsx\`) — bukan tangkapan layar aplikasi mana pun.

---

_Berkas ini dihasilkan otomatis oleh \`scripts/generate-photo-credits.cjs\`. Jangan diedit manual._
`

  fs.writeFileSync(OUTPUT, content)
  console.log(`${OUTPUT} written — ${photos.length} photographs credited`)
}

main()
