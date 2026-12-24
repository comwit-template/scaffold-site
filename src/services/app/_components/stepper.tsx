'use client'

import { useEffect, useRef } from 'react'
import { MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import styles from './title-block.module.css'

/** 하나씩 바꾸는 숫자. 누르고 있으면 이어서 바뀐다. */
export function Stepper({
  label,
  unit,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  unit: string
  value: number
  min: number
  max: number
  onChange(value: number): void
}) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <Step label={`${label} 줄이기`} by={-1} {...{ value, min, max, onChange }}>
        <MinusIcon />
      </Step>
      <output aria-live="polite">
        {value}
        <small>{unit}</small>
      </output>
      <Step label={`${label} 늘리기`} by={1} {...{ value, min, max, onChange }}>
        <PlusIcon />
      </Step>
    </div>
  )
}

function Step({
  label,
  by,
  value,
  min,
  max,
  onChange,
  children,
}: {
  label: string
  by: 1 | -1
  value: number
  min: number
  max: number
  onChange(value: number): void
  children: React.ReactNode
}) {
  const next = value + by
  const disabled = next < min || next > max
  const step = useRef(() => {})
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const isHeld = useRef(false)
  useEffect(() => {
    step.current = () => {
      if (disabled) stop()
      else onChange(next)
    }
  })
  useEffect(() => stop, [])

  function stop() {
    clearTimeout(timer.current)
  }
  function repeat() {
    isHeld.current = true
    step.current()
    timer.current = setTimeout(repeat, 90)
  }
  return (
    <Button
      variant="plain"
      size="none"
      aria-label={label}
      disabled={disabled}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        isHeld.current = false
        stop()
        timer.current = setTimeout(repeat, 420)
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(event) => event.preventDefault()}
      onClick={() => {
        // 누르고 있던 손을 뗄 때 한 번 더 바뀌지 않게 한다.
        if (!isHeld.current) step.current()
        isHeld.current = false
      }}
    >
      {children}
    </Button>
  )
}
