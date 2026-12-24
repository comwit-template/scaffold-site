// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진(긴 변 1448)과 목록용 작은 사진(720, `-s`).
//   node scripts/photos.mjs <원본 폴더>     원본 폴더: {현장}/{before,during,after}.png, kind/kind-{종류}.png
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
mkdirSync('public/site', { recursive: true })
const places = readdirSync(source, { withFileTypes: true }).filter(
  // 첫 화면 사진은 scripts/cut-sky.mjs 로 만든다.
  (entry) => entry.isDirectory() && entry.name !== 'hero',
)
for (const { name: place } of places)
  for (const file of readdirSync(join(source, place)).filter((file) => /\.(png|jpe?g|webp)$/.test(file) && !file.startsWith('ref'))) {
    // 파일 이름이 장소로 시작하면 되풀이하지 않는다: kind/kind-pipe.png → kind-pipe
    const { name } = parse(file)
    const out = `public/site/${name.startsWith(place) ? name : `${place}-${name}`}`
    const photo = sharp(join(source, place, file)).rotate().resize(1448, 1086, { fit: 'cover' })
    await photo.clone().webp({ quality: 78 }).toFile(`${out}.webp`)
    await photo.clone().resize(720).webp({ quality: 74 }).toFile(`${out}-s.webp`)
    console.log(out)
  }
