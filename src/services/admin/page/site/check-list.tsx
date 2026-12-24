'use client'

import { Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { SiteContent } from '@/lib/site'

type Item = SiteContent['check']['items'][number]
const MAX = 6

export function CheckList({ items, onChange }: { items: Item[]; onChange(items: Item[]): void }) {
  const replace = (index: number, change: Partial<Item>) =>
    onChange(items.map((item, i) => (i === index ? { ...item, ...change } : item)))
  return (
    <>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="grid grid-cols-[1fr_auto] gap-2 sm:grid-cols-[180px_1fr_auto]">
            <Input
              aria-label={`${index + 1}번째 이름`}
              value={item.title}
              maxLength={16}
              onChange={(event) => replace(index, { title: event.target.value })}
            />
            <Input
              aria-label={`${index + 1}번째 설명`}
              className="max-sm:col-span-2 max-sm:row-start-2"
              value={item.body}
              maxLength={70}
              onChange={(event) => replace(index, { body: event.target.value })}
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label={`${item.title || `${index + 1}번째`} 지우기`}
              disabled={items.length === 1}
              onClick={() => onChange(items.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </li>
        ))}
      </ul>
      {items.length < MAX ? (
        <Button variant="outline" onClick={() => onChange([...items, { title: '', body: '' }])}>
          하나 더 추가
        </Button>
      ) : null}
    </>
  )
}
