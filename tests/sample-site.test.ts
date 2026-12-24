import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import {
  formatPhone,
  inquirySchema,
  siteContentSchema,
  siteCopy,
  measure,
  workId,
  workSchema,
} from '@/lib/site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, works } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const images = [
    ...content.services.map((service) => service.image),
  ]
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
    images.push(...work.photos.map((photo) => photo.image))
  }
  for (const { url, thumb } of images)
    for (const file of [url, thumb!]) expect(existsSync(`public${file}`), file).toBe(true)
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
})

it('현장 기록의 종류는 설치 종류에 있고, 설치 전·설치·해체 뒤 사진이 한 벌씩 있다', () => {
  const kinds = content.services.map((service) => service.title)
  for (const work of works) {
    expect(kinds, work.id).toContain(work.kind)
    expect(work.photos.map((photo) => photo.label)).toEqual(siteCopy.stages)
  }
})

it('건물 둘레에 세운 현장의 면적이 어림식과 맞는다', () => {
  for (const work of works)
    if (work.building) expect(measure(work.building, content.scaffold).area, work.id).toBe(work.size)
})

it('무사고, 인증, 순위, 가격을 지어내지 않는다', () => {
  expect(content.company.license).toBe('')
  expect(JSON.stringify([content, works, siteCopy])).not.toMatch(
    /무사고|인증|1위|최고|최대|순위|보장|만원|[0-9]원|등록 업체/,
  )
})

it('업체 정보는 자리표시다', () => {
  expect(content.company.phone).toBe('010-0000-0000')
  expect(content.company.businessNumber).toBe('000-00-00000')
})

it('세팅 프롬프트가 어디서나 같은 문장이다', () => {
  // 문서에서는 줄을 나누고 인용 표시를 붙이므로 그것만 지우고 비교한다.
  const flat = (file: string) =>
    readFileSync(file, 'utf8').replaceAll(/\n\s*>?\s*/g, ' ').replaceAll(/ +/g, ' ')
  for (const file of ['README.md', 'AGENTS.md']) expect(flat(file), file).toContain(SETUP_PROMPT)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = inquirySchema.safeParse({
    kind: '시스템비계', building: null, space: '상가', area: '서울 마포구', wantedDate: null,
    period: '아직 몰라요', note: '', phone: '01000000000', agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
})
