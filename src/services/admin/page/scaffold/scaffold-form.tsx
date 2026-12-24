'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { toast } from '@/lib/components/ui/toast'
import { Scaffold } from '@/lib/components/scaffold'
import {
  areaLabel,
  buildingLine,
  LARGEST,
  measure,
  meters,
  scaffoldSchema,
  type SiteContent,
} from '@/lib/site'
import {
  AdminPageHeader,
  AdminSection,
  BuildingField,
  fromDraft,
  toDraft,
  toNumber,
} from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'

const decimal = (text: string) => text.replace(/[^\d.]/g, '').slice(0, 5)

/** 면적을 어림하는 값과 고를 수 있는 크기. 바꾸면 첫 화면, 도면, 문의의 면적이 함께 바뀐다. */
export function ScaffoldForm({ content }: { content: SiteContent }) {
  const { scaffold } = content
  const [floorHeight, setFloorHeight] = useState(String(scaffold.floorHeight))
  const [gap, setGap] = useState(String(scaffold.gap))
  const [limit, setLimit] = useState(toDraft({ ...scaffold.limit, cover: false }))
  const [start, setStart] = useState(toDraft(scaffold.start))
  const [note, setNote] = useState(scaffold.note)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))

  const { cover: _cover, ...limits } = fromDraft(limit)
  const parsed = scaffoldSchema.safeParse({
    floorHeight: toNumber(floorHeight),
    gap: toNumber(gap),
    limit: limits,
    start: fromDraft(start),
    note,
  })
  // 적는 동안 값이 잠깐 틀려도 그림은 마지막으로 맞았던 값을 보여 준다.
  const [shown, setShown] = useState(scaffold)
  if (parsed.success && JSON.stringify(parsed.data) !== JSON.stringify(shown)) setShown(parsed.data)
  const size = measure(shown.start, shown)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save({ ...content, scaffold: parsed.data })
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="세워 보기" action={saveButton} />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <AdminSection title="면적을 어림하는 값">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="한 층의 높이 (m)" required>
                <Input
                  value={floorHeight}
                  inputMode="decimal"
                  onChange={(event) => setFloorHeight(decimal(event.target.value))}
                />
              </TextField>
              <TextField label="여유 폭 (m)" helperText="벽에서 비계 바깥까지의 거리예요." required>
                <Input
                  value={gap}
                  inputMode="decimal"
                  onChange={(event) => setGap(decimal(event.target.value))}
                />
              </TextField>
            </div>
            <TextField label="면적 옆에 나오는 안내" required>
              <Input value={note} maxLength={40} onChange={(event) => setNote(event.target.value)} />
            </TextField>
          </AdminSection>
          <AdminSection title="처음에 서 있는 건물">
            <BuildingField value={start} onChange={setStart} />
          </AdminSection>
          <AdminSection
            title="손님이 고를 수 있는 가장 큰 값"
            description={`폭과 깊이는 ${LARGEST.width}m, 층수는 ${LARGEST.floors}층까지 정할 수 있어요.`}
          >
            <BuildingField value={limit} withCover={false} onChange={setLimit} />
          </AdminSection>
        </div>
        <div className="self-start overflow-hidden rounded-card border border-border lg:sticky lg:top-6">
          <div className="overflow-hidden bg-linear-to-b from-sky to-sky-soft px-4 pt-4 pb-3">
            <Scaffold building={shown.start} rule={shown} className="h-64!" />
          </div>
          <dl className="space-y-1 bg-card p-5 text-body-sm">
            <dt className="text-muted-foreground">{buildingLine(shown.start)}</dt>
            <dd className="text-title-lg">{areaLabel(size.area)}</dd>
            <dd className="text-soft-foreground">
              (둘레 {meters(size.around)}m + {meters(shown.gap)}m × 8) × 높이 {meters(size.height)}m
            </dd>
          </dl>
        </div>
      </div>
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
