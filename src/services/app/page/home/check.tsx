'use client'

import { siteCopy } from '@/lib/site'
import { SectionTitle, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 견적 전에 현장에서 보는 것. */
export function Check() {
  const { check } = useContent()
  return (
    <section className={styles.check}>
      <SectionTitle title={check.title}>{siteCopy.build.check}</SectionTitle>
      <dl>
        {check.items.map(({ title, body }) => (
          <div key={title}>
            <dt className="type-heading">{title}</dt>
            <dd className="type-body text-quiet">{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
