import type { ImageAsset } from '@/lib/image'
import type { InquiryBuilding, InquiryStatus } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminInquiryAPI {
  findAll: (filter: InquiryFilter, pageable: PageRequest) => Promise<InquiryList>
  setStatus: (id: string, status: InquiryStatus) => Promise<void>
  /** 문의와 올린 사진을 완전히 지운다. */
  remove: (id: string) => Promise<void>
}

export type InquiryFilter = { status: InquiryStatus | null }
export type InquiryList = Pageable<InquiryItem> & { counts: Record<InquiryStatus, number> }
export type InquiryItem = {
  id: string
  area: string
  /** 문의한 순간의 설치 종류 이름. */
  kind: string
  /** 문의한 순간의 건물과 계산값. 크기를 모르면 null. */
  building: InquiryBuilding | null
  /** 약 740m². 크기를 모르면 빈 글자. */
  areaSize: string
  /** 폭 12m · 깊이 9m · 5층 */
  buildingLabel: string
  space: string
  period: string
  note: string
  /** 1월 5일 (월) */
  dateLabel: string
  phone: string
  photos: ImageAsset[]
  status: InquiryStatus
  /** 3시간 전 */
  createdLabel: string
  /** 2026. 12. 24. 13:05 */
  createdAtLabel: string
}
