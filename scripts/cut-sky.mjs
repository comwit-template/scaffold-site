// 첫 화면 사진에서 하늘을 빼서, 큰 글씨가 구조물 뒤로 지나가 보이게 하는 앞쪽 그림을 만든다.
//   node scripts/cut-sky.mjs <사진.png> <이름> [채도 0.86]     → public/site/<이름>.webp, <이름>-front.webp 와 작은 파일(-s)
// 구름 없이 고르게 파란 하늘에서만 된다. 하늘이 아닌 사진이면 front 를 비워 두고 사진만 쓴다.
import sharp from 'sharp'

const [source, name, saturation = '0.86'] = process.argv.slice(2)
if (!source || !name) throw new Error('사용법: node scripts/cut-sky.mjs <사진.png> <이름> [채도]')

/** 파란 정도(파랑 − 빨강). 하늘은 크고 은빛 파이프는 작다. */
const SKY = 116
const SOLID = 72

const photo = sharp(source).removeAlpha().modulate({ saturation: Number(saturation), brightness: 1.02 })
const plain = await sharp(source).removeAlpha().raw().toBuffer()
const { data, info } = await photo.clone().raw().toBuffer({ resolveWithObject: true })
const { width, height } = info
const front = Buffer.alloc(width * height * 4)
for (let y = 0; y < height; y++) {
  // 이 줄의 하늘색. 하늘은 위아래로만 천천히 바뀐다.
  const sky = [0, 0, 0]
  let count = 0
  for (let x = 0; x < width; x++) {
    const at = (y * width + x) * 3
    if (plain[at + 2] - plain[at] < SKY + 8) continue
    for (let c = 0; c < 3; c++) sky[c] += data[at + c]
    count += 1
  }
  for (let x = 0; x < width; x++) {
    const at = (y * width + x) * 3
    const alpha = Math.min(1, Math.max(0, (SKY - (plain[at + 2] - plain[at])) / (SKY - SOLID)))
    const to = (y * width + x) * 4
    for (let c = 0; c < 3; c++) {
      // 가장자리에 섞인 하늘색을 덜어 내야 흰 글씨 위에서 파란 테가 생기지 않는다.
      const mixed = count && alpha > 0 ? (data[at + c] - (1 - alpha) * (sky[c] / count)) / alpha : data[at + c]
      front[to + c] = Math.min(255, Math.max(0, Math.round(mixed)))
    }
    front[to + 3] = Math.round(alpha * 255)
  }
}
const cut = sharp(front, { raw: { width, height, channels: 4 } })
for (const [image, out, quality] of [
  [photo, name, 92],
  [cut, `${name}-front`, 82],
]) {
  await image.clone().webp({ quality }).toFile(`public/site/${out}.webp`)
  await image.clone().resize(720).webp({ quality: 74 }).toFile(`public/site/${out}-s.webp`)
}
console.log(`${name} ${width}×${height}`)
