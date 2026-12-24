'use client'

import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { TextField } from '@/lib/components/ui/text-field'
import type { Building } from '@/lib/site'

/** 숫자는 적는 동안 글자로 둔다. 저장할 때 확인한다. */
export type BuildingDraft = { width: string; depth: string; floors: string; cover: boolean }

export const toDraft = (building: Building): BuildingDraft => ({
  width: String(building.width),
  depth: String(building.depth),
  floors: String(building.floors),
  cover: building.cover,
})
/** 빈칸은 숫자가 아닌 값으로 남겨 저장할 때 걸리게 한다. */
export const toNumber = (text: string) => (text.trim() ? Number(text) : undefined)
export const fromDraft = (draft: BuildingDraft) => ({
  width: toNumber(draft.width),
  depth: toNumber(draft.depth),
  floors: toNumber(draft.floors),
  cover: draft.cover,
})

const SIDES = [
  ['width', '폭 (m)'],
  ['depth', '깊이 (m)'],
  ['floors', '층수'],
] as const

/** 폭, 깊이, 층수와 가림막. */
export function BuildingField({
  value,
  withCover = true,
  onChange,
}: {
  value: BuildingDraft
  withCover?: boolean
  onChange(value: BuildingDraft): void
}) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
      {SIDES.map(([key, label]) => (
        <TextField key={key} label={label} required>
          <Input
            value={value[key]}
            inputMode="numeric"
            onChange={(event) => onChange({ ...value, [key]: event.target.value.replace(/\D/g, '').slice(0, 3) })}
          />
        </TextField>
      ))}
      {withCover ? (
        <label className="flex items-center gap-2.5 text-label font-semibold max-sm:col-span-3 sm:pt-6">
          <Switch checked={value.cover} onCheckedChange={(cover) => onChange({ ...value, cover })} />
          가림막
        </label>
      ) : null}
    </div>
  )
}
