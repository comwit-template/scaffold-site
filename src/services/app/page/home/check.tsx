'use client'

import { useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 견적 전에 현장에서 보는 것. */
export function Check() {
  const { check } = useContent()
  return (
    <section className={styles.check}>
      <h2 className="type-title">{check.title}</h2>
      <dl>
        {check.items.map(({ title, body }) => (
          <div key={title}>
            <dt className="type-heading">{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
