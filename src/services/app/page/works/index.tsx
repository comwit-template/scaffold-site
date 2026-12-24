'use client'

import { siteCopy } from '@/lib/site'
import { PageTitle } from '@/services/app/_components'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageTitle>{siteCopy.nav.works}</PageTitle>
      <section className="bg-white px-(--gutter) pt-[max(34px,4.4vw)] pb-[max(64px,7vw)]">{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
