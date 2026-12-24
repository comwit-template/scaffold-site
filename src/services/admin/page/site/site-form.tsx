'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { CheckList } from './check-list'
import { ServiceList } from './service-list'

const COMPANY = [
  ['name', '업체 이름'],
  ['phone', '전화번호'],
  ['area', '다니는 지역'],
  ['hours', '전화받는 시간'],
  ['email', '이메일'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['license', siteCopy.license.label],
  ['address', '주소'],
] as const

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, check, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'check' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse(draft)
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="업체 정보와 화면" action={saveButton} />

      <AdminSection title="첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          {([0, 1] as const).map((index) => (
            <TextField key={index} label={index ? '큰 글씨 둘째 줄' : '큰 글씨 첫째 줄'} required>
              <Input
                value={hero.headline[index]}
                maxLength={10}
                onChange={(event) => {
                  const headline: [string, string] = [...hero.headline]
                  headline[index] = event.target.value
                  patch('hero', { headline })
                }}
              />
            </TextField>
          ))}
        </div>
        <TextField label="큰 글씨와 함께 나오는 한 줄" required>
          <Input
            value={hero.line}
            maxLength={40}
            onChange={(event) => patch('hero', { line: event.target.value })}
          />
        </TextField>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-[1.5fr_1fr_1fr]">
          {/* 새 사진에는 하늘을 뺀 앞쪽 그림이 없다. 큰 글씨가 사진 위에 놓인다. */}
          <PhotoField
            label="넓은 화면 사진"
            image={hero.wide.image}
            onChange={(image) => patch('hero', { wide: { image, front: null } })}
          />
          <PhotoField
            label="휴대폰 사진"
            image={hero.tall.image}
            onChange={(image) => patch('hero', { tall: { image, front: null } })}
          />
        </div>
      </AdminSection>

      <AdminSection title="업체 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={!['email', 'license', 'hours'].includes(key)}
              helperText={key === 'license' ? '등록을 마친 뒤에 적어 주세요. 비워 두면 보이지 않아요.' : undefined}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title={siteCopy.nav.services}>
        <ServiceList
          services={draft.services}
          onChange={(services) => setDraft((current) => ({ ...current, services }))}
        />
      </AdminSection>

      <AdminSection title="견적 전에 보는 것">
        <TextField label="제목" required>
          <Input
            value={check.title}
            maxLength={30}
            onChange={(event) => patch('check', { title: event.target.value })}
          />
        </TextField>
        <CheckList items={check.items} onChange={(items) => patch('check', { items })} />
      </AdminSection>

      <AdminSection title="맨 아래 전화번호">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="제목" required>
            <Input
              value={contact.title}
              maxLength={20}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="제목 아래" required>
            <Input
              value={contact.body}
              maxLength={60}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
        </div>
        <PhotoField
          label="뒤에 놓이는 사진"
          image={contact.image}
          className="max-w-64"
          onChange={(image) => patch('contact', { image })}
        />
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
