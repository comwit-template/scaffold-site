import type { WorkInput, WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminWorkAPI {
  /** 숨긴 현장까지 모두. */
  findAll: (pageable: PageRequest) => Promise<Pageable<WorkView>>
  find: (id: string) => Promise<WorkView | null>
  /** id 가 null 이면 새로 등록한다. */
  save: (id: string | null, input: WorkInput) => Promise<string>
  remove: (id: string) => Promise<void>
}
