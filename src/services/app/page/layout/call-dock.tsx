'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRightIcon, PhoneIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 모바일에서 언제나 누를 수 있는 전화와 문의. */
export function CallDock() {
  const pathname = usePathname()
  const { company } = useContent()
  const isContact = pathname === '/contact'
  return (
    <div className={styles.dock} data-only={isContact ? 'call' : undefined}>
      <a href={`tel:${company.phone}`} aria-label={`${company.phone}로 전화하기`}>
        <PhoneIcon />
        {isContact ? company.phone : '전화'}
      </a>
      {isContact ? null : (
        <Link href="/contact">
          {siteCopy.nav.contact}
          <ArrowRightIcon />
        </Link>
      )}
    </div>
  )
}
