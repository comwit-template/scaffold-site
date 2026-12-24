'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { SiteContent } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

type Service = SiteContent['services'][number]
const MAX = 8

export function ServiceList({
  services,
  onChange,
}: {
  services: Service[]
  onChange(services: Service[]): void
}) {
  const replace = (index: number, change: Partial<Service>) =>
    onChange(services.map((service, i) => (i === index ? { ...service, ...change } : service)))
  return (
    <>
      <div className="divide-y divide-border">
        {services.map((service, index) => (
          <div key={index} className="grid gap-4 py-6 first:pt-0 sm:grid-cols-[180px_1fr]">
            <PhotoField
              label={service.title || `${index + 1}번째 종류`}
              image={service.image}
              onChange={(image) => replace(index, { image })}
            />
            <div className="space-y-4">
              <TextField label="이름" required>
                <Input
                  value={service.title}
                  maxLength={16}
                  onChange={(event) => replace(index, { title: event.target.value })}
                />
              </TextField>
              <TextField label="설명" required>
                <Textarea
                  value={service.body}
                  maxLength={200}
                  onChange={(event) => replace(index, { body: event.target.value })}
                />
              </TextField>
              <TextField label="쓰는 곳" helperText="쉼표로 나눠 4개까지 적어 주세요." required>
                <UsesInput uses={service.uses} onChange={(uses) => replace(index, { uses })} />
              </TextField>
              {services.length > 1 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive-strong"
                  onClick={() => onChange(services.filter((_, i) => i !== index))}
                >
                  이 종류 빼기
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {services.length < MAX ? (
        <Button
          variant="outline"
          onClick={() =>
            onChange([...services, { title: '', body: '', uses: [], image: services[0].image }])
          }
        >
          종류 추가
        </Button>
      ) : null}
    </>
  )
}

/** 쉼표를 치는 동안 글자가 바뀌지 않게 적은 그대로 들고 있는다. */
function UsesInput({
  uses,
  onChange,
  ...props
}: { uses: string[]; onChange(uses: string[]): void } & Omit<
  React.ComponentProps<typeof Input>,
  'value' | 'onChange'
>) {
  const [text, setText] = useState(uses.join(', '))
  return (
    <Input
      {...props}
      value={text}
      onChange={(event) => {
        setText(event.target.value)
        onChange(
          event.target.value
            .split(',')
            .map((use) => use.trim())
            .filter(Boolean),
        )
      }}
    />
  )
}
