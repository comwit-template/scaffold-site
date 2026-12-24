import { keepPreviousData, model, query, type QuerySeedContext } from '@comwit/state'
import type { WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'
import { workApi } from '../source'
import type { WorkState } from './types'

export const work = model<WorkState>({
  list: query<Pageable<WorkView>, PageRequest>({
    initialData: { items: [], total: 0, page: 1, limit: 12, totalPages: 0 },
    queryFn: (pageable) => workApi.findAll(pageable),
    placeholderData: keepPreviousData,
  }),
  // 목록 항목이 곧 상세라서 목록에서 넘어오면 기다리지 않고 그린다.
  detail: query<WorkView | null, string, WorkView>({
    initialData: null,
    queryFn: (id) => workApi.find(id),
    seed: (id, { state }: QuerySeedContext<WorkState>) =>
      state.list.data.items.find((item) => item.id === id),
  }),
  page: 1,
})
