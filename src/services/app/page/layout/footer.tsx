'use client'

import { usePathname } from 'next/navigation'
import { ArrowUpIcon, PhoneIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { Brand, useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

export function Footer() {
  const pathname = usePathname()
  const { company, contact } = useContent()
  const license = company.license || (sampleSite ? siteCopy.license.empty : '')
  return (
    <footer>
      {/* 견적 문의 화면에는 적을 것이 많아 전화번호를 되풀이하지 않는다. */}
      {pathname === '/contact' ? null : (
        <div className={styles.call}>
          <h2 className="type-heading">{contact.title}</h2>
          <a href={`tel:${company.phone}`}>
            <PhoneIcon />
            {company.phone}
          </a>
          <Trestle />
          <p className="type-body">{contact.body}</p>
        </div>
      )}
      <div className={styles.footer}>
        <div>
          <Brand />
          <a href="#top" className={styles.top} aria-label="맨 위로">
            <ArrowUpIcon className="size-5" />
          </a>
        </div>
        <address>
          <span>대표 {company.owner}</span>
          <span>사업자등록번호 {company.businessNumber}</span>
          {license ? (
            <span>
              {siteCopy.license.label} {license}
            </span>
          ) : null}
          <span>{company.address}</span>
          {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
        </address>
        {sampleSite ? <p>업체 정보와 현장 기록은 견본이고, 사진은 AI로 만들었어요.</p> : null}
      </div>
    </footer>
  )
}

/** 전화번호가 올라선 비계 한 단. 화면 끝까지 같은 칸이 이어진다. */
function Trestle() {
  return (
    <svg className={styles.trestle} width="100%" height="150" aria-hidden="true">
      <defs>
        <pattern id="trestle" width="150" height="150" x="50%" patternUnits="userSpaceOnUse">
          {(
            [
              ['#45586b', 7],
              ['#c9d5df', 4.6],
              ['#fff', 1.6],
            ] as const
          ).map(([color, size]) => (
            <g key={color} stroke={color} strokeWidth={size} fill="none">
              <path d="M75 12V142M0 78H150M0 34H150" />
              <path d="M75 134 150 87M0 87 75 40" strokeWidth={size * 0.7} />
            </g>
          ))}
          <path d="M58 145H92" stroke="#6b7f93" strokeWidth="7" />
          <circle cx="75" cy="34" r="5.5" fill="var(--signal)" />
          <circle cx="75" cy="78" r="5.5" fill="var(--signal)" />
          <path d="M0 7H150" stroke="#8498a9" strokeWidth="14" />
          <path d="M0 5.500H150" stroke="#e8eff5" strokeWidth="9" />
        </pattern>
      </defs>
      <rect width="100%" height="150" fill="url(#trestle)" />
    </svg>
  )
}
