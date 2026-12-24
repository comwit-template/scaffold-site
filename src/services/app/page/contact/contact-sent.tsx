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
          {sampleSite ? '이렇게 접수돼요' : '문의를 받았어요'}
        </h2>
        <p className="type-body mt-[0.8em]">
          {sampleSite
            ? '견본 홈페이지라 실제로 접수되지 않았어요. 적은 내용은 이 브라우저에만 남아 있어요.'
            : '적어 주신 번호로 연락드릴게요.'}
        </p>
        {sent.failedPhotos ? (
          <p role="alert" className="mt-3 text-[17px] font-bold text-destructive-strong">
            사진 {sent.failedPhotos}장은 올리지 못했어요. 통화할 때 알려 주세요.
          </p>
        ) : null}
        <Button
          variant="plain"
          size="none"
          className={`${actionButton({ tone: 'line' })} mt-8`}
          onClick={onReset}
        >
          다른 문의 하기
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
