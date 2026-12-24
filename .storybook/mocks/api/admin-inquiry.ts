import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import {
  areaLabel,
  buildingLine,
  measure,
  siteCopy,
  type Building,
  type InquiryStatus,
} from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

// 받은 사람이 현장 기록을 바꿔도 보이게, 없는 기록이면 사진 없이 둔다.
const photosOf = (id: string) =>
  (sampleData.works.find((work) => work.id === id)?.photos ?? []).slice(0, 1).map((photo) => photo.image)

// 연락처는 모두 자리표시다. 서버와 같은 함수로 문장을 만들 수 없어(server-only) 여기서 적는다.
const { floorHeight, gap } = sampleData.content.scaffold
const row = (
  id: string,
  status: InquiryStatus,
  kind: string,
  size: [width: number, depth: number, floors: number, cover?: boolean] | null,
  [space, area, dateLabel, period]: [string, string, string, string],
  createdLabel: string,
  createdAtLabel: string,
  photos: InquiryItem['photos'] = [],
  note = '',
): InquiryItem => {
  const building: Building | null = size && {
    width: size[0], depth: size[1], floors: size[2], cover: size[3] ?? false,
  }
  const area_ = building && measure(building, { floorHeight, gap }).area
  return {
    id, status, kind, space, area, dateLabel, period, createdLabel, createdAtLabel, photos, note,
    building: building && { ...building, floorHeight, gap, area: area_! },
    areaSize: area_ ? areaLabel(area_) : '',
    buildingLabel: building ? buildingLine(building) : siteCopy.form.building.unknown,
    phone: '010-0000-0000',
  }
}
const samples = (): InquiryItem[] => [
  row('1', 'new', '시스템비계', [11, 9, 4, true], ['상가', '서울 마포구', '1월 5일 (화)', '한 달쯤'], '12분 전', '2026. 12. 24. 10:18', photosOf('shop'), '1층 가게는 문을 열어 둔 채로 공사하고 싶어요.'),
  row('2', 'new', '시스템비계', [14, 10, 4], ['빌라·주택', '서울 은평구', '1월 11일 (월)', '2주까지'], '2시간 전', '2026. 12. 24. 08:31', photosOf('villa')),
  row('3', 'new', '잘 모르겠어요', null, ['그 밖', '경기 안양시', '아직 안 정했어요', '아직 몰라요'], '어제', '2026. 12. 23. 19:02', [], '간판을 바꾸는데 어떤 비계가 맞는지 모르겠어요.'),
  row('4', 'talking', '시스템비계', [40, 12, 3], ['학교', '경기 부천시', '1월 8일 (금)', '한 달쯤'], '어제', '2026. 12. 23. 11:40', photosOf('school')),
  row('5', 'talking', '내부 작업 발판', [22, 16, 2], ['공장·창고', '인천 남동구', '12월 30일 (수)', '2주까지'], '3일 전', '2026. 12. 21. 15:27', photosOf('factory')),
  row('6', 'done', '강관비계', [8, 7, 3], ['빌라·주택', '서울 관악구', '12월 19일 (토)', '2주까지'], '1주 전', '2026. 12. 16. 14:05'),
  row('7', 'done', '시스템비계', [12, 20, 2], ['교회', '경기 양평군', '12월 11일 (금)', '2주까지'], '2주 전', '2026. 12. 9. 09:52', photosOf('church')),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
