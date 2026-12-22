/**
 * Derives the brand assets used by the deck from the supplied TO HELP logo.
 *
 *   public/images/tohelp-logo.jpg  (source, flat artwork on a white studio background)
 *     -> public/images/tohelp-logo.png   full lockup, transparent background
 *     -> public/images/tohelp-mark.png   the hands symbol on its own
 *     -> public/favicon.svg              favicon built around the symbol
 *
 * Run with:  npm run prepare:logo
 */
const sharp = require('sharp')
const fs = require('node:fs')

const SOURCE = 'public/images/tohelp-logo.jpg'

/** Replace the white background with transparency, feathering the antialiased rim. */
async function knockOutWhite(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info

  for (let i = 0; i < data.length; i += channels) {
    const min = Math.min(data[i], data[i + 1], data[i + 2])
    if (min >= 250) data[i + 3] = 0
    else if (min > 215) data[i + 3] = Math.round(((250 - min) / 35) * 255)
  }

  return sharp(data, { raw: { width, height, channels } }).png().toBuffer()
}

async function main() {
  const cut = await knockOutWhite(SOURCE)

  // Full lockup -------------------------------------------------------------
  const lockup = await sharp(cut).trim({ threshold: 1 }).toBuffer()
  const lockupMeta = await sharp(lockup).metadata()
  await sharp(lockup)
    .resize({ width: 1200, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile('public/images/tohelp-logo.png')

  // Symbol only -------------------------------------------------------------
  // The wordmark sits underneath the symbol; keep the upper band, then re-trim.
  const symbolBand = Math.round(lockupMeta.height * 0.55)
  const mark = await sharp(lockup)
    .extract({ left: 0, top: 0, width: lockupMeta.width, height: symbolBand })
    .trim({ threshold: 1 })
    .toBuffer()
  const markMeta = await sharp(mark).metadata()
  await sharp(mark)
    .resize({ width: 512, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile('public/images/tohelp-mark.png')

  // Favicon -----------------------------------------------------------------
  const markBase64 = (await sharp(mark).resize({ width: 256 }).png().toBuffer()).toString('base64')
  fs.writeFileSync(
    'public/favicon.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#142B4A"/>
  <image href="data:image/png;base64,${markBase64}" x="8" y="14" width="48" height="36" preserveAspectRatio="xMidYMid meet"/>
</svg>
`,
  )

  console.log(`lockup  ${lockupMeta.width}x${lockupMeta.height} -> public/images/tohelp-logo.png`)
  console.log(`symbol  ${markMeta.width}x${markMeta.height} -> public/images/tohelp-mark.png`)
  console.log('favicon -> public/favicon.svg')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
