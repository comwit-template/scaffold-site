'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy, workLine } from '@/lib/site'
import { cellButton, RisePhoto, WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './home.module.css'

/** 한 곳은 직접 끌어 보고, 나머지는 옆에서 고른다. */
export function Works() {
  const work = useWork((state) => ({ list: state.list.suspend({ page: 1, limit: 3 }) }))
  const [first, ...others] = work.list.data.items
  if (!first) return null
  return (
    <section className={styles.works}>
      <div className={styles.head}>
        <h2 className="type-title">{siteCopy.nav.works}</h2>
        <Link href="/works" className={cellButton({ tone: 'line' })}>
          <span>모두 보기</span>
          <ArrowRightIcon />
        </Link>
      </div>
      <div className={styles.first}>
        <RisePhoto work={first} />
        <Link href={`/works/${first.id}`} className={styles.caption}>
          <strong className="type-heading">{first.title}</strong>
          <span>{workLine(first)}</span>
        </Link>
      </div>
      <div className={styles.others}>
        {others.map((item) => (
          <WorkCard key={item.id} work={item} />
        ))}
      </div>
    </section>
  )
}
