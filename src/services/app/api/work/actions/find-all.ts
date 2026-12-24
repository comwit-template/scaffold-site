'use server'

import type { WorkView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { workRepository, type Pageable, type PageRequest } from '@/server/repository'
import { presentWork } from '@/server/site'

async function _findAll({ page, limit }: PageRequest): Promise<Pageable<WorkView>> {
  const found = await workRepository.findAll(
    { publishedOnly: true },
    { page: Math.max(1, Math.trunc(page) || 1), limit: Math.min(24, Math.max(1, Math.trunc(limit) || 1)) },
  )
  return { ...found, items: found.items.map(presentWork) }
}

export const findAll = createAction(_findAll)
