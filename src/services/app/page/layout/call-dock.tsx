'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRightIcon, PhoneIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useBuild, useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 모바일에서 언제나 누를 수 있는 전화와 문의. 첫 화면에서는 지금 보이는 크기를 담아 간다. */
export function CallDock() {
  const pathname = usePathname()
  const { company } = useContent()
  const { building, actions } = useBuild()
  const isContact = pathname === '/contact'
  const isHome = pathname === '/'
  return (
    <div className={styles.dock} data-only={isContact ? 'call' : undefined}>
      <a href={`tel:${company.phone}`} aria-label={`${company.phone}로 전화하기`}>
        <PhoneIcon />
        {isContact ? company.phone : '전화'}
      </a>
      {isContact ? null : (
        <Link href="/contact" onClick={() => isHome && actions.setBuilding(building)}>
          {isHome ? siteCopy.build.ask : siteCopy.nav.contact}
          <ArrowRightIcon />
        </Link>
      )}
    </div>
  )
}
