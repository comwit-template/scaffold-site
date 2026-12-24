import type { WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface WorkAPI {
  /** 공개한 현장 기록. 최근 순서. */
  findAll: (pageable: PageRequest) => Promise<Pageable<WorkView>>
  /** 없거나 숨긴 현장은 null. */
  find: (id: string) => Promise<WorkView | null>
}
