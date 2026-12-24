'use client'

export * from './types'

import { create } from '@comwit/state'
import { chooseActions } from './actions/choose'
import { build } from './model'
import type { BuildActions, BuildState } from './types'

export const useBuildState = create<BuildState, BuildActions>(build, { actions: [chooseActions] })
