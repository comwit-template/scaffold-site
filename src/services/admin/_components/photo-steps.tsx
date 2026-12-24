'use client'

import { ArrowLeftIcon, ArrowRightIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { ImageAsset } from '@/lib/image'
import { siteCopy } from '@/lib/site'
import { PhotoField } from './photo-field'

type Step = { label: string; image: ImageAsset }

/** 순서가 있는 사진. 설치 전, 설치, 해체 뒤 순서로 놓는다. */
export function PhotoSteps({
  steps,
  max,
  onChange,
}: {
  steps: Step[]
  max: number
  onChange(steps: Step[]): void
}) {
  const replace = (index: number, change: Partial<Step>) =>
    onChange(steps.map((step, i) => (i === index ? { ...step, ...change } : step)))
  function move(index: number, to: number) {
    const next = [...steps]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {steps.map((step, index) => (
        <div key={step.image.url + index} className="space-y-2">
          <PhotoField
            label={step.label || `사진 ${index + 1}`}
            image={step.image}
            onChange={(image) => replace(index, { image })}
          />
          <Input
            aria-label={`사진 ${index + 1} 이름`}
            value={step.label}
            maxLength={12}
            onChange={(event) => replace(index, { label: event.target.value })}
          />
          <div className="flex">
            <Button
              variant="ghost"
              size="icon"
              aria-label="앞으로"
              disabled={index === 0}
              onClick={() => move(index, index - 1)}
            >
              <ArrowLeftIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="뒤로"
              disabled={index === steps.length - 1}
              onClick={() => move(index, index + 1)}
            >
              <ArrowRightIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto"
              aria-label="사진 빼기"
              onClick={() => onChange(steps.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      ))}
      {steps.length < max ? (
        <PhotoField
          label="새 사진"
          image={null}
          onChange={(image) =>
            onChange([...steps, { image, label: siteCopy.stages[steps.length] ?? '사진' }])
          }
        />
      ) : null}
    </div>
  )
}
