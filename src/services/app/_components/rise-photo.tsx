'use client'

import { useState, type CSSProperties, type PointerEvent } from 'react'
import { ChevronsUpDownIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import type { WorkView } from '@/lib/site'
import styles from './rise-photo.module.css'

const clamp = (value: number) => Math.min(100, Math.max(0, value))

/**
 * 발판을 끌어 올리면 비계가 따라 올라오는 사진. 아래 칸을 눌러 단계를 바로 볼 수도 있다.
 * 사진이 두 장뿐이면 두 장만 비교한다.
 */
export function RisePhoto({ work }: { work: Pick<WorkView, 'title' | 'photos'> }) {
  const { photos } = work
  const [level, setLevel] = useState(56)
  /** 세 번째부터는 끌지 않고 통째로 바꾼다. */
  const [later, setLater] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [before, during] = photos
  const active = later ?? (level > 50 ? 1 : 0)

  function follow(event: PointerEvent<HTMLElement>) {
    const { top, height } = event.currentTarget.parentElement!.getBoundingClientRect()
    setLevel(clamp(((top + height - event.clientY) / height) * 100))
  }

  return (
    <div className={styles.rise}>
      <div
        className={styles.photo}
        data-dragging={isDragging}
        style={{ '--level': `${level}%` } as CSSProperties}
      >
        <img
          src={before.image.url}
          width={before.image.width}
          height={before.image.height}
          alt={`${work.title} ${before.label}`}
          draggable="false"
        />
        <img
          className={styles.up}
          src={during.image.url}
          width={during.image.width}
          height={during.image.height}
          alt={`${work.title} ${during.label}`}
          draggable="false"
        />
        {photos.slice(2).map(({ label, image }, index) => (
          <img
            key={image.url}
            className={styles.later}
            data-shown={later === index + 2}
            src={image.url}
            width={image.width}
            height={image.height}
            alt={`${work.title} ${label}`}
            aria-hidden={later !== index + 2}
            draggable="false"
          />
        ))}
        {later === null ? (
          <div
            role="slider"
            tabIndex={0}
            aria-orientation="vertical"
            aria-label={`${before.label}과 ${during.label} 비교`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(level)}
            aria-valuetext={`${during.label} 사진 ${Math.round(level)}%`}
            className={styles.plank}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId)
              setIsDragging(true)
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event)
            }}
            onLostPointerCapture={() => setIsDragging(false)}
            onKeyDown={(event) => {
              const step = { ArrowUp: 6, ArrowRight: 6, ArrowDown: -6, ArrowLeft: -6 }[event.key]
              if (!step) return
              event.preventDefault()
              setLevel((value) => clamp(value + step))
            }}
          >
            <span aria-hidden="true">
              <ChevronsUpDownIcon />
            </span>
          </div>
        ) : null}
      </div>
      <div className={styles.stages}>
        {photos.map(({ label, image }, index) => (
          <Button
            key={image.url}
            variant="plain"
            size="none"
            aria-pressed={active === index}
            onClick={() => {
              setLater(index > 1 ? index : null)
              if (index < 2) setLevel(index ? 100 : 0)
            }}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  )
}
