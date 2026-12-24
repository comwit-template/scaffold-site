import type { Building } from '@/lib/site'

export type BuildState = {
  /** 손님이 정한 건물. 손대지 않았으면 null 이고 화면은 견본 건물을 보여 준다. */
  building: Building | null
  /** 손님이 고른 설치 종류의 이름. */
  kind: string | null
}
export type BuildActions = {
  setBuilding(building: Building | null): void
  setKind(kind: string | null): void
  /** 이 탭에서 고르던 것을 되살린다. */
  restore(): void
}
