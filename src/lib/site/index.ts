import { z } from 'zod'
import { SMALLEST, type Building } from './build'
import { siteCopy } from './copy'

export { siteCopy } from './copy'
export * from './build'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})
const staged = z.object({ label: line(12), image: photoSchema })

/** front 는 사진에서 하늘을 뺀 그림이다. 큰 글씨가 구조물 뒤로 지나가 보이게 한다. */
const heroPhoto = z.object({ image: photoSchema, front: photoSchema.nullable() })

/** 그림으로 그릴 수 있는 가장 큰 건물. 관리자의 한도도 이 안에서 정한다. */
export const LARGEST = { width: 60, depth: 60, floors: 15 } as const
const names = { width: '폭', depth: '깊이', floors: '층수' } as const
const missing = { width: '폭을', depth: '깊이를', floors: '층수를' } as const
const side = (key: keyof typeof SMALLEST) => {
  const unit = key === 'floors' ? '층' : 'm'
  return z
    .number(`${missing[key]} 적어 주세요.`)
    .int(`${names[key]}: 소수점 없이 적어 주세요.`)
    .min(SMALLEST[key], `${names[key]}: ${SMALLEST[key]}${unit}부터 적어 주세요.`)
    .max(LARGEST[key], `${names[key]}: ${LARGEST[key]}${unit}까지 적을 수 있어요.`)
}
const sides = { width: side('width'), depth: side('depth'), floors: side('floors') }
export const buildingSchema = z.object({ ...sides, cover: z.boolean() })

export const scaffoldSchema = z
  .object({
    floorHeight: z.number('층 높이를 적어 주세요.').min(2, '층 높이는 2m부터 적어 주세요.').max(8, '층 높이는 8m까지 적을 수 있어요.'),
    gap: z.number('여유 폭을 적어 주세요.').min(0.3, '여유 폭은 0.3m부터 적어 주세요.').max(3, '여유 폭은 3m까지 적을 수 있어요.'),
    /** 손님이 고를 수 있는 가장 큰 값. */
    limit: z.object(sides),
    /** 손님이 고르기 전에 첫 화면에 서 있는 건물. */
    start: buildingSchema,
    /** 면적 옆에 나오는 안내 한 줄. */
    note: line(60),
  })
  .refine(({ limit, start }) => within(start, limit), '처음 보이는 건물이 고를 수 있는 가장 큰 값보다 커요.')

/** 고를 수 있는 한도 안인지. */
export const within = (building: Omit<Building, 'cover'>, limit: Omit<Building, 'cover'>) =>
  building.width <= limit.width && building.depth <= limit.depth && building.floors <= limit.floors

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(/^[0-9-]+$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
    /** 다니는 지역. 첫 화면과 맨 아래에 나온다. */
    area: line(40),
    /** 전화받는 시간. 비워 두면 보이지 않는다. */
    hours: z.string().trim().max(40, '40자까지 쓸 수 있어요.'),
    /** 공사업 등록번호. 받기 전에는 비워 둔다. 비어 있으면 등록 업체라고 쓰지 않는다. */
    license: z.string().trim().max(40, '40자까지 쓸 수 있어요.'),
  }),
  hero: z.object({
    /** 첫 화면의 큰 글씨 두 줄. 짧고 쉬운 영어나 상호를 쓴다. */
    headline: z.tuple([line(10), line(10)]),
    /** 큰 글씨 아래의 한국어 한 줄. */
    line: line(40),
    /** 넓은 화면과 휴대폰의 사진. */
    wide: heroPhoto,
    tall: heroPhoto,
  }),
  scaffold: scaffoldSchema,
  services: z
    .array(
      z.object({
        title: line(16),
        body: line(200),
        image: photoSchema,
        /** 어디에 쓰는지 짧은 낱말로. */
        uses: z.array(line(14)).min(1, '쓰는 곳을 하나는 적어 주세요.').max(4, '쓰는 곳은 4개까지 넣을 수 있어요.'),
      }),
    )
    .min(1)
    .max(8)
    .refine((list) => new Set(list.map(({ title }) => title)).size === list.length, '같은 이름의 설치 종류가 두 번 있어요.'),
  /** 견적 전에 현장에서 보는 것. */
  check: z.object({
    title: line(30),
    items: z.array(z.object({ title: line(16), body: line(70) })).min(1).max(6),
  }),
  /** 맨 아래에서 전화번호가 크게 나오는 곳. */
  contact: z.object({ title: line(20), body: line(60), image: photoSchema }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z.object({
  title: line(40),
  area: line(20),
  space: line(12),
  kind: line(16),
  /** 설치 면적(m²). */
  size: z.number().int().positive('설치 면적을 적어 주세요.').max(99999),
  /** 세워 둔 날수. */
  days: z.number().int().positive('세워 둔 날수를 적어 주세요.').max(999),
  summary: line(300),
  /** 건물 둘레에 세운 곳만 적는다. 손님이 같은 크기로 문의할 수 있다. */
  building: buildingSchema.nullable(),
  photos: z.array(staged).min(2, '설치 전과 설치 사진이 한 장씩은 있어야 해요.').max(8),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 570m² */
export const squareMeters = (size: number) => `${size}${siteCopy.work.sizeUnit}`
/** 목록에 쓰는 한 줄. 예: 서울 은평구 · 시스템비계 · 660m² */
export const workLine = (work: { area: string; kind: string; size: number }) =>
  [work.area, work.kind, squareMeters(work.size)].join(' · ')

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

/** 2026-01-05 */
const day = z.iso.date('설치 희망일을 고르거나 ‘아직 안 정했어요’를 선택해 주세요.')
const { form } = siteCopy

export const inquirySchema = z.object({
  /** 설치 종류의 이름, 또는 "잘 모르겠어요". 지금 있는 종류인지는 서버가 확인한다. */
  kind: z.string('설치 종류를 골라 주세요.').min(1, '설치 종류를 골라 주세요.').max(16),
  /** null 은 크기를 모른다는 답이다. */
  building: buildingSchema.nullable(),
  space: z.enum(form.space.options, '건물 용도를 골라 주세요.'),
  area: z.string().trim().min(2, '현장 지역을 적어 주세요.').max(60, '60자까지 쓸 수 있어요.'),
  /** null 은 아직 정하지 않았다는 답이다. */
  wantedDate: day.nullable(),
  period: z.enum(form.period.options, '사용 기간을 골라 주세요.'),
  note: z.string().trim().max(200, '200자까지 쓸 수 있어요.'),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  agreed: z.literal(true, '개인정보 수집·이용 동의가 필요합니다.'),
})
export type InquiryInput = z.infer<typeof inquirySchema>

/** 문의한 순간의 건물과 어림 면적. 나중에 관리자가 계산식을 고쳐도 문의는 그대로 남는다. */
export type InquiryBuilding = Building & { floorHeight: number; gap: number; area: number }

/** 1월 5일 (화) */
export function dayLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const weekday = '일월화수목금토'[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
  return `${month}월 ${day}일 (${weekday})`
}

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
