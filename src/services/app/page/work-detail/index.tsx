'use client'

import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Scaffold } from '@/lib/components/scaffold'
import { siteCopy, squareMeters, within } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { actionButton, RisePhoto, useContent } from '@/services/app/_components'
import { useBuildState } from '@/services/app/state/build'
import { useWork } from '@/services/app/state/work'
import styles from './work-detail.module.css'

const words = siteCopy.work

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const router = useRouter()
  const { scaffold, services } = useContent()
  const build = useBuildState((state) => ({ actions: state.actions }))
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />

  const { building } = item
  const canAsk = building && within(building, scaffold.limit)
  const facts = [
    [words.kind, item.kind],
    [words.space, item.space],
    [words.size, squareMeters(item.size)],
    [words.days, `${item.days}일`],
  ]
  return (
    <article>
      <header className={styles.head}>
        <Link href="/works">
          <ArrowLeftIcon />
          {siteCopy.nav.works}
        </Link>
        <h1 className={styles.title}>{item.title}</h1>
        <p>{item.area}</p>
      </header>
      <div className={styles.photo}>
        <RisePhoto work={item} />
      </div>
      <dl className={styles.facts}>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className={styles.body}>
        <p>{item.summary}</p>
        {building ? (
          <div>
            <div className={styles.drawing}>
              <Scaffold building={building} rule={scaffold} />
            </div>
            {canAsk ? (
              <Button
                variant="plain"
                size="none"
                className={actionButton()}
                onClick={() => {
                  build.actions.setBuilding(building)
                  if (services.some(({ title }) => title === item.kind)) build.actions.setKind(item.kind)
                  router.push('/contact')
                }}
              >
                이 크기로 견적 문의
                <ArrowRightIcon />
              </Button>
            ) : null}
          </div>
        ) : (
          <Link href="/contact" className={`${actionButton()} self-start justify-self-start`}>
            {siteCopy.nav.contact}
            <ArrowRightIcon />
          </Link>
        )}
      </section>
    </article>
  )
}

function WorkNotFound() {
  return (
    <div className="px-(--gutter) py-[12vw]">
      <h1 className="text-[clamp(30px,3.6vw,60px)] font-semibold tracking-[-0.045em]">현장을 찾을 수 없습니다.</h1>
      <Link href="/works" className={`${actionButton()} mt-[1.6em]`}>
        {siteCopy.nav.works} 보기
        <ArrowRightIcon />
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div aria-hidden="true">
      <div className={styles.head}>
        <div className="mt-11 h-[clamp(38px,4.5vw,78px)] w-3/5 bg-ink/10" />
        <div className="mt-4 h-6 w-2/5 bg-ink/10" />
      </div>
      <div className={styles.photo}>
        <div className="aspect-[4/3] bg-ink/10" />
      </div>
    </div>
  )
}
