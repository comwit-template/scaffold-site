'use client'

import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './work-list.module.css'

const LIMIT = 12

export function WorkList() {
  const work = useWork((state) => ({
    list: state.list.suspend({ page: state.page, limit: LIMIT }),
    actions: state.actions,
  }))
  const { items, page, totalPages } = work.list.data
  if (!items.length) return <p className="type-heading py-[6vw]">곧 현장 기록을 올릴게요.</p>
  return (
    <>
      <div className={styles.list} aria-busy={work.list.isFetching}>
        {items.map((item, index) => (
          <WorkCard key={item.id} work={item} large={index === 0} />
        ))}
      </div>
      <Pager className="mt-16" page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </>
  )
}

export function WorkListSkeleton() {
  return (
    <div className={styles.list}>
      {[0, 1, 2, 3].map((key) => (
        <div key={key}>
          <Skeleton className="aspect-[4/3] w-full" />
          <Skeleton className="mt-5 h-7 w-2/3" />
          <Skeleton className="mt-3 h-5 w-1/2" />
        </div>
      ))}
    </div>
  )
}
