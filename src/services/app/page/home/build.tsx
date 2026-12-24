'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Scaffold } from '@/lib/components/scaffold'
import { siteCopy } from '@/lib/site'
import { actionButton, SectionTitle, SizeCells, useBuild, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 세워 보기. 크기를 바꾸면 비계가 다시 올라가고, 정한 크기는 문의까지 따라간다. */
export function Build() {
  const { scaffold } = useContent()
  const { building, area, actions } = useBuild()
  return (
    <section id="build" className={styles.build}>
      <SectionTitle title={siteCopy.titles.build} className={styles.buildTitle}>
        {siteCopy.build.lead}
      </SectionTitle>
      <div className={styles.stage}>
        <Scaffold building={building} rule={scaffold} />
      </div>
      <div className={styles.controls}>
        <SizeCells building={building} onChange={actions.setBuilding} />
        <div className={styles.result} role="status">
          <span>{siteCopy.build.area}</span>
          <strong className="type-number">
            <small>약</small> {area}
            <small>m²</small>
          </strong>
        </div>
        <p>{scaffold.note}</p>
        <Link
          href="/contact"
          className={`${actionButton()} w-full`}
          onClick={() => actions.setBuilding(building)}
        >
          {siteCopy.build.ask}
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
