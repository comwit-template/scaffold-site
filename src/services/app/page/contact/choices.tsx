'use client'

import { Button } from '@/lib/components/ui/button'

export const choice =
  'min-h-12 rounded-none border border-ink/25 bg-white px-[1.1em] text-[17px] font-medium hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white'

/** 하나만 고르는 큰 단추들. */
export function Choices({
  options,
  value,
  onChange,
}: {
  options: readonly string[]
  value: string
  onChange(value: string): void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          variant="plain"
          size="none"
          aria-pressed={option === value}
          className={choice}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
