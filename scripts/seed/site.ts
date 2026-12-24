import 'server-only'
import type { ImageAsset } from '../../src/lib/image'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository, workRepository } from '../../src/server/repository'

const { content, works } = sampleData

/** 업체 정보와 화면에 있는 사진을 모두 찾아 바꾼다. 사진 칸을 더해도 여기는 고치지 않는다. */
export function mapPhotos<T>(value: T, change: (image: ImageAsset) => ImageAsset): T {
  if (Array.isArray(value)) return value.map((item) => mapPhotos(item, change)) as T
  if (value === null || typeof value !== 'object') return value
  if ('url' in value && 'width' in value && 'height' in value)
    return change(value as unknown as ImageAsset) as T
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, mapPhotos(item, change)]),
  ) as T
}

/** 견본이 쓰는 사진. 키는 `/site/shop-before.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const files: Record<string, string> = {}
  mapPhotos([content, works], (image) => {
    files[image.url] = `public${image.url}`
    return image
  })
  return files
}

/**
 * 견본 업체 정보, 화면 문구, 현장 기록를 DB로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 관리자가 고친 내용은 덮지 않고, 지운 현장를 되살리지 않는다.
 */
export async function seedSite(photos: Record<string, ImageAsset>) {
  const uploaded = (image: ImageAsset) => photos[image.url]

  // 목록은 최근 순서다. 뒤에서부터 넣어야 견본과 같은 순서로 보인다.
  const started = Date.now()
  let added = 0
  for (const [index, { id, ...work }] of works.toReversed().entries()) {
    if (await workRepository.exists(id)) continue
    await workRepository.create(
      mapPhotos(work, uploaded),
      id,
      new Date(started + index),
    )
    added += 1
  }

  const siteKept = (await siteRepository.find()) !== null
  if (!siteKept) await siteRepository.save(mapPhotos(content, uploaded))
  return { added, siteKept }
}
