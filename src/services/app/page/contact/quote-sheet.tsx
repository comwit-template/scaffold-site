'use client'

import { Scaffold } from '@/lib/components/scaffold'
import { areaLabel, measure, siteCopy, type Building } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from './contact.module.css'

/** 적는 대로 채워지는 견적 도면. 위는 그림, 아래는 적은 내용이다. */
export function QuoteSheet({
  building,
  unknown = false,
  rows,
}: {
  /** null 은 크기를 모르거나 아직 정하지 않은 것. 그림은 견본 건물로 옅게 보여 준다. */
  building: Building | null
  /** 손님이 크기를 모른다고 답했는지. */
  unknown?: boolean
  rows: (readonly [label: string, value: string])[]
}) {
  const { scaffold } = useContent()
  return (
    <div className={styles.sheet}>
      <div className={styles.drawing} data-empty={!building}>
        <Scaffold building={building ?? scaffold.start} rule={scaffold} />
      </div>
      <dl>
        <div>
          <dt>{siteCopy.build.area}</dt>
          <dd>{building
              ? areaLabel(measure(building, scaffold).area)
              : unknown
                ? '현장 확인 필요'
                : '–'}</dd>
        </div>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || '–'}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
