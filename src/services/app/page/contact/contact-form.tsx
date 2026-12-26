'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRightIcon, CheckIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { DatePicker } from '@/lib/components/ui/date-picker'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Scaffold } from '@/lib/components/scaffold'
import { kstToday } from '@/lib/kst'
import {
  areaLabel,
  buildingLine,
  dayLabel,
  formatPhone,
  inquirySchema,
  siteCopy,
  type Building,
} from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { actionButton, SizeCells, useBuild, useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices, choice } from './choices'
import styles from './contact.module.css'
import { FieldGroup } from './field-group'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import { QuoteSheet } from './quote-sheet'

const { form, consent, build: words } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = ['kind', 'building', 'space', 'area', 'wantedDate', 'period', 'note', 'phone', 'agreed'] as const
type Field = (typeof ORDER)[number]

const inputLook = 'h-14 rounded-none border border-ink/25 bg-white px-4 text-[17px]'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field = 'gap-3! [&_label]:text-[18px] [&_label]:font-semibold [&_p]:text-[16px] [&_p]:font-semibold'

export function ContactForm() {
  const { services, scaffold } = useContent()
  const { chosen, building, kind, area: size, actions } = useBuild()
  const [kindUnknown, setKindUnknown] = useState(false)
  const [sizeUnknown, setSizeUnknown] = useState(false)
  const [space, setSpace] = useState('')
  const [area, setArea] = useState('')
  const [wantedDate, setWantedDate] = useState('')
  const [dateUnknown, setDateUnknown] = useState(false)
  const [period, setPeriod] = useState('')
  const [note, setNote] = useState('')
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const clear = (name: Field) => setErrors((current) => ({ ...current, [name]: undefined }))
  const kindValue = kindUnknown ? form.kind.unknown : (kind ?? '')
  const buildingValue = sizeUnknown ? null : chosen

  function resize(next: Building) {
    actions.setBuilding(next)
    setSizeUnknown(false)
    clear('building')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      kind: kindValue,
      building: buildingValue,
      space,
      area,
      wantedDate: dateUnknown ? null : wantedDate,
      period,
      note,
      phone,
      agreed,
    })
    const next: typeof errors = {}
    // 손대지 않은 견본 크기를 손님의 건물로 보내지 않는다.
    if (!buildingValue && !sizeUnknown) next.building = '건물 크기를 정하거나 ‘크기를 잘 몰라요’를 눌러 주세요.'
    for (const issue of parsed.error?.issues ?? []) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    const first = ORDER.find((name) => next[name])
    if (parsed.success && !first) {
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
      )
      return
    }
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target?.querySelector<HTMLElement>('input, button:not(:disabled)')?.focus({ preventScroll: true })
  }

  return (
    <div className={styles.page}>
      <form noValidate onSubmit={submit} className="grid min-w-0 gap-12">
        {sampleSite ? (
          <p className="text-[16px] font-semibold">
            실제 문의는 접수하지 않습니다. 연락처와 사진은 예시 자료를 사용해 주세요.
          </p>
        ) : null}
        <FieldGroup name="kind" label={form.kind.label} error={errors.kind}>
          <Choices
            options={[...services.map(({ title }) => title), form.kind.unknown]}
            value={kindValue}
            onChange={(value) => {
              const unknown = value === form.kind.unknown
              setKindUnknown(unknown)
              actions.setKind(unknown ? null : value)
              clear('kind')
            }}
          />
        </FieldGroup>

        <FieldGroup
          name="building"
          label={form.building.label}
          hint="예상 설치 면적은 외벽 네 면 기준입니다. 실제 견적은 현장 확인 후 산정합니다."
          error={errors.building}
        >
          <div className={styles.size} data-empty={!buildingValue}>
            <div className={styles.strip}>
              <Scaffold building={building} rule={scaffold} labels={false} />
              <p>
                <span>{words.area}</span>
                <strong>{buildingValue ? areaLabel(size) : '–'}</strong>
              </p>
            </div>
            <div className={styles.cells}>
              <SizeCells building={building} onChange={resize} />
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {buildingValue || sizeUnknown ? null : (
              <Button variant="plain" size="none" className={choice} onClick={() => resize(building)}>
                <CheckIcon className="mr-1.5 size-5" />
                이 크기로 선택
              </Button>
            )}
            <Button
              variant="plain"
              size="none"
              aria-pressed={sizeUnknown}
              className={choice}
              onClick={() => {
                setSizeUnknown(!sizeUnknown)
                clear('building')
              }}
            >
              {form.building.unknown}
            </Button>
          </div>
        </FieldGroup>

        <FieldGroup name="space" label={form.space.label} error={errors.space}>
          <Choices
            options={form.space.options}
            value={space}
            onChange={(value) => {
              setSpace(value)
              clear('space')
            }}
          />
        </FieldGroup>

        <div id="field-area">
          <TextField label={form.area.label} error={errors.area} className={field}>
            <Input
              className={inputLook}
              value={area}
              placeholder={form.area.placeholder}
              autoComplete="address-level2"
              onChange={(event) => {
                setArea(event.target.value)
                clear('area')
              }}
            />
          </TextField>
        </div>

        <FieldGroup name="wantedDate" label={form.date.label} error={errors.wantedDate}>
          <div className="flex flex-wrap gap-2">
            <DatePicker
              className={cn(inputLook, 'w-[230px] font-semibold')}
              value={dateUnknown ? '' : wantedDate}
              min={kstToday()}
              triggerProps={{ 'aria-label': form.date.label }}
              onChange={(value) => {
                setWantedDate(value)
                setDateUnknown(false)
                clear('wantedDate')
              }}
            />
            <Button
              variant="plain"
              size="none"
              aria-pressed={dateUnknown}
              className={cn(choice, 'min-h-14')}
              onClick={() => {
                setDateUnknown(!dateUnknown)
                clear('wantedDate')
              }}
            >
              {form.date.unknown}
            </Button>
          </div>
        </FieldGroup>

        <FieldGroup name="period" label={form.period.label} error={errors.period}>
          <Choices
            options={form.period.options}
            value={period}
            onChange={(value) => {
              setPeriod(value)
              clear('period')
            }}
          />
        </FieldGroup>

        <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
          <PhotoPicker photos={photos} onChange={setPhotos} />
        </FieldGroup>

        <div id="field-note">
          <TextField label={form.note.label} error={errors.note} className={field}>
            <Input
              className={inputLook}
              value={note}
              maxLength={200}
              placeholder={form.note.placeholder}
              onChange={(event) => {
                setNote(event.target.value)
                clear('note')
              }}
            />
          </TextField>
        </div>

        <div id="field-phone">
          <TextField label={form.phone.label} error={errors.phone} className={field}>
            <Input
              type="tel"
              className={inputLook}
              value={phone}
              placeholder={form.phone.placeholder}
              autoComplete="tel"
              onChange={(event) => {
                setPhone(formatPhone(event.target.value))
                clear('phone')
              }}
            />
          </TextField>
        </div>

        <div id="field-agreed" className="border-t border-ink pt-6">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[17px] font-semibold">
            <Checkbox
              checked={agreed}
              onCheckedChange={(value) => {
                setAgreed(value)
                clear('agreed')
              }}
              className="size-6 rounded-none border-ink/50 bg-white"
            />
            {consent.label}
          </label>
          {errors.agreed ? (
            <p role="alert" className="mt-1 text-[16px] font-semibold text-destructive-strong">
              {errors.agreed}
            </p>
          ) : null}
          <dl className="mt-3 grid gap-1 text-[16px] leading-relaxed text-quiet">
            {consent.rows.map(([label, value]) => (
              <div key={label} className="flex gap-3">
                <dt className="w-[5.6em] shrink-0 font-bold">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-[16px] text-quiet">{consent.note}</p>
        </div>

        <div>
          {inquiry.error ? (
            <p role="alert" className="mb-3 text-[17px] font-bold text-destructive-strong">
              {inquiry.error}
            </p>
          ) : null}
          {sampleSite ? (
            <p className="mb-3 text-[16px] font-semibold">
              입력 내용은 이 브라우저에만 남습니다. 문의와 사진은 업체에 전송하지 않습니다.
            </p>
          ) : null}
          <Button
            type="submit"
            variant="plain"
            size="none"
            disabled={inquiry.isSending}
            className={cn(actionButton(), 'h-16 w-full text-[18px]')}
          >
            {sampleSite
              ? inquiry.isSending ? '확인 중…' : '문의 내용 확인하기'
              : inquiry.isSending ? '보내는 중…' : '견적 문의 보내기'}
            <ArrowRightIcon />
          </Button>
        </div>
      </form>
      <aside className={styles.aside} aria-label="견적 문의 내용">
        <QuoteSheet
          building={buildingValue}
          unknown={sizeUnknown}
          rows={[
            [words.size, buildingValue ? buildingLine(buildingValue) : sizeUnknown ? form.building.unknown : ''],
            [siteCopy.work.kind, kindValue],
            [siteCopy.work.space, space],
            [form.area.label, area],
            [form.date.label, dateUnknown ? form.date.unknown : wantedDate ? dayLabel(wantedDate) : ''],
            [form.period.label, period],
            [form.phone.label, phone],
          ]}
        />
      </aside>
    </div>
  )
}
