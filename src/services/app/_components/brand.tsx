'use client'

import Link from 'next/link'
import { BrandMark } from '@/lib/components/brand-mark'
import styles from './site.module.css'
import { useContent } from './use-content'

export function Brand() {
  const { company } = useContent()
  return (
    <Link className={styles.brand} href="/">
      <BrandMark />
      {company.name}
    </Link>
  )
}
