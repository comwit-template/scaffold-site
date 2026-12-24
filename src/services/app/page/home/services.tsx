'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { SectionTitle, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 나란히 선 사진. 가리킨 것이 옆으로 넓어진다. */
export function Services() {
  const { services } = useContent()
  return (
    <section className={styles.services}>
      <SectionTitle title={siteCopy.titles.services}>{siteCopy.nav.services}</SectionTitle>
      <ul>
        {services.map(({ title, uses, image }, index) => (
          <li key={title}>
            <Link href={`/services#s${index + 1}`}>
              <img
                src={image.url}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
              />
              <h3 className="type-heading">{title}</h3>
              <p>{uses[0]}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
