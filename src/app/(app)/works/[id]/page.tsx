import { Suspense } from 'react'
import type { Metadata } from 'next'
import { connection } from 'next/server'
import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import WorkDetail, { WorkDetailSkeleton } from '@/services/app/page/work-detail'
import { workApi } from '@/services/app/state/source'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const work = await workApi.find(id)
  if (!work) return { title: siteCopy.nav.works, robots: { index: false, follow: false } }
  const after = work.photos.at(-1)!.image
  return buildMetadata({
    title: work.title,
    description: work.summary,
    path: `/works/${id}`,
    ogImage: after,
  })
}

// 본문은 정적이다. id 는 화면이 직접 읽고, 목록에서 넘어오면 기다리지 않고 그린다.
export default function Page() {
  return (
    <>
      <Suspense fallback={<WorkDetailSkeleton />}>
        <WorkDetail />
      </Suspense>
      <Suspense>
        <Connection />
      </Suspense>
    </>
  )
}

async function Connection() {
  await connection()
  return null
}
