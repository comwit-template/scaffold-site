'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, workSchema, type WorkInput, type WorkView } from '@/lib/site'
import { AdminSection, BuildingField, fromDraft, PhotoSteps, toDraft } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { useAdminWork } from '@/services/admin/state/work'

const { kind: kindLabel, size, sizeUnit, days } = siteCopy.work
const EMPTY = { width: '', depth: '', floors: '', cover: false }
const digits = (value: string) => value.replace(/\D/g, '').slice(0, 5)

export function WorkForm({ work }: { work: WorkView | null }) {
  const [title, setTitle] = useState(work?.title ?? '')
  const [area, setArea] = useState(work?.area ?? '')
  const [space, setSpace] = useState(work?.space ?? '')
  const [sizeText, setSizeText] = useState(work ? String(work.size) : '')
  const [daysText, setDaysText] = useState(work ? String(work.days) : '')
  const [summary, setSummary] = useState(work?.summary ?? '')
  const [kind, setKind] = useState(work?.kind ?? '')
  const [hasBuilding, setHasBuilding] = useState(Boolean(work?.building))
  const [building, setBuilding] = useState(work?.building ? toDraft(work.building) : EMPTY)
  const [photos, setPhotos] = useState<WorkInput['photos']>(work?.photos ?? [])
  const [published, setPublished] = useState(work?.published ?? true)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((s) => ({ content: s.content.load() }))
  const state = useAdminWork((s) => ({ isSaving: s.isSaving, actions: s.actions }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = workSchema.safeParse({
      title,
      area,
      space,
      kind,
      size: Number(sizeText),
      days: Number(daysText),
      summary,
      building: hasBuilding ? fromDraft(building) : null,
      photos,
      published,
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(work?.id ?? null, parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection title="사진" description="설치 전, 설치, 해체 뒤 순서로 넣어 주세요. 첫 장 위로 둘째 장이 올라와요.">
        <PhotoSteps steps={photos} max={8} onChange={setPhotos} />
      </AdminSection>
      <AdminSection title={kindLabel}>
        <div className="flex flex-wrap gap-1.5">
          {[...new Set([...(site.content.data?.services ?? []).map((service) => service.title), kind])]
            .filter(Boolean)
            .map((title) => (
              <Button
                key={title}
                variant={title === kind ? 'default' : 'outline'}
                aria-pressed={title === kind}
                onClick={() => setKind(title)}
              >
                {title}
              </Button>
            ))}
        </div>
        <label className="flex items-center justify-between gap-4 border-t border-border pt-4 text-body-sm font-semibold">
          건물 둘레에 세운 현장
          <Switch checked={hasBuilding} onCheckedChange={setHasBuilding} />
        </label>
        {hasBuilding ? (
          <>
            <p className="text-body-sm text-soft-foreground">
              적은 크기로 그림이 그려지고, 손님이 같은 크기로 문의할 수 있어요.
            </p>
            <BuildingField value={building} onChange={setBuilding} />
          </>
        ) : null}
      </AdminSection>
      <AdminSection title="내용">
        <TextField label="제목" required>
          <Input value={title} maxLength={40} onChange={(event) => setTitle(event.target.value)} />
        </TextField>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="지역" required>
            <Input value={area} maxLength={20} onChange={(event) => setArea(event.target.value)} />
          </TextField>
          <TextField label={siteCopy.work.space} required>
            <Input value={space} maxLength={12} onChange={(event) => setSpace(event.target.value)} />
          </TextField>
          <TextField label={`${size} (${sizeUnit})`} required>
            <Input
              value={sizeText}
              inputMode="numeric"
              onChange={(event) => setSizeText(digits(event.target.value))}
            />
          </TextField>
          <TextField label={`${days} (일)`} required>
            <Input
              value={daysText}
              inputMode="numeric"
              onChange={(event) => setDaysText(digits(event.target.value))}
            />
          </TextField>
        </div>
        <TextField label="설명" required>
          <Textarea
            value={summary}
            maxLength={300}
            onChange={(event) => setSummary(event.target.value)}
          />
        </TextField>
        <label className="flex items-center justify-between gap-4 border-t border-border pt-4 text-body-sm font-semibold">
          홈페이지에 공개
          <Switch checked={published} onCheckedChange={setPublished} />
        </label>
      </AdminSection>
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-between">
        {work ? (
          <Button
            variant="ghost"
            className="text-destructive-strong"
            disabled={state.isSaving}
            onClick={() => state.actions.remove(work.id)}
          >
            지우기
          </Button>
        ) : null}
        <Button type="submit" size="lg" className="ml-auto" disabled={state.isSaving}>
          {state.isSaving ? '저장 중…' : work ? '저장' : '등록'}
        </Button>
      </div>
    </form>
  )
}
