import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { findAll } from './actions/find-all'
import { remove } from './actions/remove'
import { save } from './actions/save'

export const work = resolveActions({ find, findAll, remove, save })
