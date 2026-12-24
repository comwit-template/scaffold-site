import { Suspense } from 'react'
import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import WorksPage, { WorkList, WorkListSkeleton } from '@/services/app/page/works'

export const metadata = buildMetadata({ title: siteCopy.nav.works, path: '/works' })

export default function Page() {
  return (
    <WorksPage>
      <Suspense fallback={<WorkListSkeleton />}>
        <WorkList />
      </Suspense>
    </WorksPage>
  )
}
