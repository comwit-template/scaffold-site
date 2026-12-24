'use client'

import type { CSSProperties } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUpIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

export function Footer() {
  const pathname = usePathname()
  const { company, contact } = useContent()
  const license = company.license || (sampleSite ? siteCopy.license.empty : '')
  // 화면 폭에 맞춰 상호를 가득 쓴다. 한글은 영문보다 한 글자가 넓다.
  const letters = [...company.name].reduce((sum, letter) => sum + (letter > 'ᄀ' ? 1.36 : 1), 0)
  return (
    <footer>
      {/* 견적 문의 화면에는 적을 것이 많아 전화번호를 되풀이하지 않는다. */}
      {pathname === '/contact' ? null : (
        <div className={styles.call}>
          <img
            src={contact.image.url}
            alt=""
            width={contact.image.width}
            height={contact.image.height}
            loading="lazy"
          />
          <h2 className="type-title">{contact.title}</h2>
          <p className="type-body">{contact.body}</p>
          <a href={`tel:${company.phone}`} className="type-number">
            {company.phone}
          </a>
          {company.hours ? <small>{company.hours}</small> : null}
        </div>
      )}
      <div className={styles.footer}>
        <address>
          <span>대표 {company.owner}</span>
          <span>사업자등록번호 {company.businessNumber}</span>
          {license ? (
            <span>
              {siteCopy.license.label} {license}
            </span>
          ) : null}
          <span>{company.address}</span>
          <span>{company.area}</span>
          {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
        </address>
        <a href="#top" className={styles.top}>
          맨 위로
          <ArrowUpIcon />
        </a>
        {sampleSite ? <p>업체 정보와 현장 기록은 견본이고, 사진은 AI로 만들었어요.</p> : null}
        <strong
          className={styles.wordmark}
          style={{ '--letters': letters } as CSSProperties}
          aria-hidden="true"
        >
          {company.name}
        </strong>
      </div>
    </footer>
  )
}
