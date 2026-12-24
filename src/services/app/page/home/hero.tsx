'use client'

import Link from 'next/link'
import { ArrowRightIcon, MapPinIcon } from '@comwit/ui/icons'
import { Scaffold } from '@/lib/components/scaffold'
import { siteCopy } from '@/lib/site'
import { cellButton, SizeCells, useBuild, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 첫 화면이 곧 세워 보기다. 도면 아래 표제란에서 크기를 바꾸면 비계가 다시 올라간다. */
export function Hero() {
  const { company, hero, scaffold } = useContent()
  const { building, area, actions } = useBuild()
  return (
    <section className={styles.hero}>
      <div className={styles.words}>
        <h1>
          <span>{hero.headline[0]}</span> <span>{hero.headline[1]}</span>
        </h1>
        <p>
          <MapPinIcon />
          {company.area}
        </p>
      </div>
      <div className={styles.stage}>
        <Scaffold building={building} rule={scaffold} />
      </div>
      <div className={styles.block}>
        <SizeCells building={building} onChange={actions.setBuilding} />
        <div className={styles.result} role="status">
          <span>{siteCopy.build.area}</span>
          <strong>
            <small>약</small> {area}
            <small>m²</small>
          </strong>
          <p>{scaffold.note}</p>
        </div>
        <Link
          href="/contact"
          className={`${cellButton()} ${styles.ask}`}
          onClick={() => actions.setBuilding(building)}
        >
          <span>{siteCopy.build.ask}</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
