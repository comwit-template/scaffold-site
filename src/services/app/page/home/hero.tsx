'use client'

import Link from 'next/link'
import { ArrowDownIcon, ArrowRightIcon } from '@comwit/ui/icons'
import type { ImageAsset } from '@/lib/image'
import { siteCopy } from '@/lib/site'
import { actionButton, useContent } from '@/services/app/_components'
import styles from './hero.module.css'

/** 한쪽 화면에만 앞쪽 그림이 있을 때 빈자리를 채우는 투명한 점. */
const CLEAR = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

/** 하늘 사진, 큰 글씨, 하늘을 뺀 구조물 순서로 겹친다. 글씨가 비계 뒤에서 발판 위에 선다. */
export function Hero() {
  const { hero, company } = useContent()
  const { wide, tall } = hero
  return (
    <section className={styles.hero}>
      <Scene wide={wide.image} tall={tall.image} priority />
      <h1>
        <span>{hero.headline[0]}</span> <span>{hero.headline[1]}</span>
      </h1>
      {wide.front || tall.front ? <Scene wide={wide.front} tall={tall.front} /> : null}
      <div className={styles.intro}>
        <p>{company.area}</p>
        <p>{hero.line}</p>
        <div className={styles.links}>
          <Link href="/contact" className={actionButton({ tone: 'white' })}>
            비계 {siteCopy.nav.contact}
            <ArrowRightIcon />
          </Link>
          <a href="#build">
            {siteCopy.build.invite}
            <ArrowDownIcon />
          </a>
        </div>
      </div>
    </section>
  )
}

function Scene({
  wide,
  tall,
  priority = false,
}: {
  wide: ImageAsset | null
  tall: ImageAsset | null
  priority?: boolean
}) {
  return (
    <picture className={styles.scene}>
      {/* 세로로 긴 화면은 휴대폰 사진을 쓴다. hero.module.css 의 조건과 같다. */}
      <source media="(max-width: 800px), (max-aspect-ratio: 1/1)" srcSet={tall?.url ?? CLEAR} />
      <img
        src={wide?.url ?? CLEAR}
        alt=""
        draggable="false"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  )
}
