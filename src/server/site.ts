import 'server-only'
import {
  areaLabel,
  buildingLine,
  dayLabel,
  measure,
  siteCopy,
  type InquiryBuilding,
  type InquiryInput,
  type SiteContent,
  type WorkView,
} from '@/lib/site'
import type { Inquiry, Work } from '@/server/repository'

/** DB 행에서 화면에 필요한 것만 고른다. 고객 화면과 관리자가 함께 쓴다. */
export const presentWork = ({
  createdAt: _createdAt,
  updatedAt: _updatedAt,
  deletedAt: _deletedAt,
  ...work
}: Work): WorkView => work

/** 문의에 남길 건물. 면적은 손님이 보낸 값을 쓰지 않고 여기서 다시 계산한다. */
export const inquiryBuilding = (
  building: InquiryInput['building'],
  { floorHeight, gap }: SiteContent['scaffold'],
): InquiryBuilding | null =>
  building && {
    ...building,
    floorHeight,
    gap,
    area: measure(building, { floorHeight, gap }).area,
  }

/** 문의 사진은 문의마다 다른 폴더에 둔다. */
export const inquiryPhotoPath = (id: string) => `inquiries/${id}`

/** 관리자 목록과 상세에서 읽는 말로 바꾼다. */
export const presentAnswers = ({ building, wantedDate }: Pick<Inquiry, 'building' | 'wantedDate'>) => ({
  building,
  areaSize: building ? areaLabel(building.area) : '',
  buildingLabel: building ? buildingLine(building) : siteCopy.form.building.unknown,
  dateLabel: wantedDate ? dayLabel(wantedDate) : siteCopy.form.date.unknown,
})
