/**
 * 세워 보기의 계산. 건물의 폭, 깊이, 층수로 비계 설치 면적을 어림한다.
 * 가격은 계산하지 않는다. 층 높이와 여유 폭은 관리자가 정한다.
 */
export type Building = {
  /** m */
  width: number
  /** m */
  depth: number
  floors: number
  /** 바깥에 가림막을 치는지. */
  cover: boolean
}
export type ScaffoldRule = {
  /** 한 층의 높이(m). */
  floorHeight: number
  /** 벽에서 비계 바깥까지의 거리(m). */
  gap: number
}

/** 고를 수 있는 가장 작은 값. 가장 큰 값은 관리자가 정한다. */
export const SMALLEST = { width: 4, depth: 4, floors: 1 } as const
export type Side = keyof typeof SMALLEST

/** 적산에서 쓰는 쌍줄비계 식: (건물 둘레 + 여유 폭 × 8) × 높이 */
export function measure(building: Pick<Building, Side>, { floorHeight, gap }: ScaffoldRule) {
  const around = 2 * (building.width + building.depth)
  const margin = gap * 8
  const height = building.floors * floorHeight
  return { around, margin, height, area: roundArea((around + margin) * height) }
}

/** 어림값이라 10m² 단위로 말한다. */
export const roundArea = (area: number) => Math.max(10, Math.round(area / 10) * 10)

/** 소수점이 필요할 때만 붙인다: 15, 7.2 */
export const meters = (value: number) => String(Math.round(value * 10) / 10)

/** 폭 12m · 깊이 9m · 5층 · 가림막 */
export const buildingLine = ({ width, depth, floors, cover }: Building) =>
  [`폭 ${width}m`, `깊이 ${depth}m`, `${floors}층`, cover ? '가림막' : ''].filter(Boolean).join(' · ')

/** 약 1470m². 제목 글꼴의 쉼표가 마침표처럼 보여서 자릿점을 찍지 않는다. */
export const areaLabel = (area: number) => `약 ${area}m²`
