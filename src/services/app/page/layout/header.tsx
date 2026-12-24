'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MenuIcon, XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { Brand, useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

const links = [
  ['/services', siteCopy.nav.services],
  ['/works', siteCopy.nav.works],
  ['/contact', siteCopy.nav.contact],
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { company } = useContent()
  return (
    <header
      className={styles.header}
      // 첫 화면에서는 하늘 사진 위에 얹힌다.
      data-over={pathname === '/' && !open}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
      onClick={(event) => {
        if ((event.target as Element).closest('a')) setOpen(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <Brand />
      <Button
        variant="plain"
        size="none"
        className={styles.menu}
        aria-expanded={open}
        aria-controls="navigation"
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        onClick={() => setOpen(!open)}
      >
        {open ? <XIcon /> : <MenuIcon />}
      </Button>
      <nav id="navigation" className={styles.nav} data-open={open} aria-label="주요 메뉴">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
        <a href={`tel:${company.phone}`} className={styles.hotline}>
          {company.phone}
        </a>
      </nav>
    </header>
  )
}
