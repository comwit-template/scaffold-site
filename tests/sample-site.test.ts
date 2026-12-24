import { existsSync, readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'

vi.mock('@/server/repository', () => ({ siteRepository: {}, workRepository: {} }))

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
import { samplePhotos } from '../scripts/seed/site'

const { content, works } = sampleData
/** 받은 사람이 자기 업체로 바꾸기 전의 견본에만 맞는 확인. */
const isSample = content.company.businessNumber === '000-00-00000'

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
  }
  for (const file of Object.values(samplePhotos()))
    for (const path of [file, file.replace('.webp', '-s.webp')])
      expect(existsSync(path), path).toBe(true)
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
})

it('현장 기록의 종류는 모두 설치 종류에 있다', () => {
  const kinds = content.services.map((service) => service.title)
  for (const work of works) expect(kinds, work.id).toContain(work.kind)
})

it.runIf(isSample)('건물 둘레에 세운 견본의 면적이 어림식과 맞고, 세 단계 사진이 있다', () => {
  for (const work of works) {
    if (work.building) expect(measure(work.building, content.scaffold).area, work.id).toBe(work.size)
    expect(work.photos.map((photo) => photo.label)).toEqual(siteCopy.stages)
  }
})

it.runIf(isSample)('무사고, 인증, 순위, 가격을 지어내지 않는다', () => {
  expect(content.company.license).toBe('')
  expect(content.company.phone).toBe('010-0000-0000')
  expect(JSON.stringify([content, works, siteCopy])).not.toMatch(
    /무사고|인증|1위|최고|최대|순위|보장|만원|[0-9]원|등록 업체/,
  )
})

it('세팅 글이 어디서나 줄까지 같고, 채울 빈칸이 있다', () => {
  for (const file of ['README.md', 'AGENTS.md']) {
    // 인용 표시와 들여쓰기만 떼고 비교한다.
    const text = readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, '')
    expect(text, file).toContain(SETUP_PROMPT)
  }
  // 작업 화면의 입력칸에 그대로 들어간다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':'))
  expect(blanks.length).toBeGreaterThanOrEqual(5)
  expect(blanks.length).toBeLessThanOrEqual(8)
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
