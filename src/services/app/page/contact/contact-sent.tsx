'use client'

import { useEffect, useRef } from 'react'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { buildingLine, dayLabel, siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { actionButton } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'
import styles from './contact.module.css'
import { QuoteSheet } from './quote-sheet'

const { form, build, work } = siteCopy

export function ContactSent({ sent, onReset }: { sent: SentInquiry; onReset(): void }) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    scrollTo({ top: 0 })
  }, [])
  return (
    <div className={`${styles.page} ${styles.sent}`}>
      <div>
        <h2 ref={title} tabIndex={-1} className="text-[clamp(30px,3.2vw,54px)] font-semibold tracking-[-0.045em] outline-none">
          {sampleSite ? '문의 내용 확인' : '견적 문의를 받았습니다'}
        </h2>
        <p className="type-body mt-[0.8em]">
          {sampleSite
            ? '실제 문의는 접수하지 않았습니다. 입력 내용은 이 브라우저에만 남고 사진은 전송하지 않습니다.'
            : '입력하신 번호로 연락드리겠습니다. 설치 희망일은 확정일이 아닙니다.'}
        </p>
        {sent.failedPhotos ? (
          <p role="alert" className="mt-3 text-[17px] font-bold text-destructive-strong">
            사진 {sent.failedPhotos}장을 {sampleSite ? '읽지 못했습니다.' : '첨부하지 못했습니다. 통화할 때 알려 주세요.'}
          </p>
        ) : null}
        <Button
          variant="plain"
          size="none"
          className={`${actionButton({ tone: 'line' })} mt-8`}
          onClick={onReset}
        >
          {sampleSite ? '다시 작성하기' : '다른 견적 문의하기'}
          <ArrowRightIcon />
        </Button>
      </div>
      <QuoteSheet
        building={sent.building}
        unknown={!sent.building}
        rows={[
          [build.size, sent.building ? buildingLine(sent.building) : form.building.unknown],
          [work.kind, sent.kind],
          [work.space, sent.space],
          [form.area.label, sent.area],
          [form.date.label, sent.wantedDate ? dayLabel(sent.wantedDate) : form.date.unknown],
          [form.period.label, sent.period],
          [form.photos.label, sent.photoCount ? `${sent.photoCount}장` : '없음'],
          [form.note.label, sent.note],
          [form.phone.label, sent.phone],
        ]}
      />
    </div>
  )
}
