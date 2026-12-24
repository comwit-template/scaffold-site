'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 설치 종류가 비계의 한 층씩을 차지한다. */
export function Services() {
  const { services } = useContent()
  return (
    <section className={styles.services}>
      <h2 className="type-title">{siteCopy.nav.services}</h2>
      <ul>
        {services.map(({ title, uses, image }, index) => (
          <li key={title}>
            <Link href={`/services#s${index + 1}`}>
              <h3>{title}</h3>
              {/* 낱말 가운데서 줄이 바뀌지 않게 한다. */}
              <p>{uses.map((use) => use.replaceAll(' ', '\u00a0')).join(' · ')}</p>
              <img
                src={image.url}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
              />
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
