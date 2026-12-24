import { action } from '@comwit/state'
import { buildingSchema, type Building } from '@/lib/site'
import { keepBuild, keptBuild, type KeptBuild } from '@/lib/site/kept-build'
import { build } from '../model'
import type { BuildActions } from '../types'

export const chooseActions = action<BuildActions>(({ state }) => {
  class ChooseActions {
    private model = state(build)

    setBuilding(building: Building | null) {
      this.model.building = building
      keepBuild({ building, kind: this.model.kind })
    }
    setKind(kind: string | null) {
      this.model.kind = kind
      keepBuild({ building: this.model.building, kind })
    }
    restore() {
      if (this.model.building || this.model.kind) return
      const kept = keptBuild() as Partial<KeptBuild> | null
      const building = buildingSchema.safeParse(kept?.building)
      if (building.success) this.model.building = building.data
      if (typeof kept?.kind === 'string') this.model.kind = kept.kind
    }
  }
  return new ChooseActions()
})
