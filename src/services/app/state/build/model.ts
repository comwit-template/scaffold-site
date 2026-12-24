import { model } from '@comwit/state'
import type { BuildState } from './types'

export const build = model<BuildState>({ building: null, kind: null })
