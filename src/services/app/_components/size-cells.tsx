'use client'

import { Switch } from '@/lib/components/ui/switch'
import { siteCopy, SMALLEST, type Building } from '@/lib/site'
import { Stepper } from './stepper'
import { useContent } from './use-content'
import styles from './title-block.module.css'

const words = siteCopy.build
const SIDES = [
  ['width', 'm'],
  ['depth', 'm'],
  ['floors', '층'],
] as const

/** 폭, 깊이, 층수, 가림막 네 칸. 첫 화면과 문의가 함께 쓴다. */
export function SizeCells({
  building,
  onChange,
}: {
  building: Building
  onChange(building: Building): void
}) {
  const { limit } = useContent().scaffold
  return (
    <>
      {SIDES.map(([key, unit]) => (
        <div key={key} className={styles.cell} data-cell={key}>
          <span className={styles.name}>{words[key]}</span>
          <Stepper
            label={words[key]}
            unit={unit}
            value={building[key]}
            min={SMALLEST[key]}
            max={limit[key]}
            onChange={(value) => onChange({ ...building, [key]: value })}
          />
        </div>
      ))}
      <label className={styles.cell} data-cell="cover">
        <span className={styles.name}>{words.cover}</span>
        <span className={styles.cover}>
          <Switch
            checked={building.cover}
            onCheckedChange={(cover) => onChange({ ...building, cover })}
          />
          {building.cover ? '둘러요' : '없이'}
        </span>
      </label>
    </>
  )
}
