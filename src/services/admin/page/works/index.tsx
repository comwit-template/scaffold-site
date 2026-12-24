'use client'

import { PlusIcon } from '@comwit/ui/icons'
import { adminRoutes } from '@/lib/admin-routes'
import { ForesightLink as Link } from '@/lib/components/foresight-link'
import { Button } from '@/lib/components/ui/button'
import { Chip } from '@/lib/components/ui/chip'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { workLine } from '@/lib/site'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminWork } from '@/services/admin/state/work'

export default function Works() {
  const work = useAdminWork((state) => ({
    list: state.list.load({ page: state.page, limit: 20 }),
    actions: state.actions,
  }))
  const { items, page, totalPages } = work.list.data
  return (
    <AdminPage>
      <AdminPageHeader
        title="현장 기록"
        action={
          <Button asChild>
            <Link href={`${adminRoutes.works}/new`}>
              <PlusIcon />
              현장 등록
            </Link>
          </Button>
        }
      />
      {work.list.isLoading ? (
        <Skeleton className="h-96 w-full rounded-card" />
      ) : work.list.isError ? (
        <EmptyState title="현장 기록을 불러오지 못했어요" description="잠시 뒤에 새로고침해 주세요." />
      ) : items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={work.list.isFetching}
        >
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`${adminRoutes.works}/${item.id}`}
                className="flex items-center gap-4 p-3 transition-colors hover:bg-accent sm:p-4"
              >
                <span className="flex shrink-0 gap-0.5 overflow-hidden rounded-control">
                  {item.photos.slice(0, 2).map(({ label, image }) => (
                    <img
                      key={image.url}
                      src={image.thumb ?? image.url}
                      alt={label}
                      width={image.width}
                      height={image.height}
                      className="aspect-[4/3] w-16 object-cover sm:w-28"
                    />
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body font-semibold">{item.title}</span>
                  <span className="block text-body-sm text-muted-foreground">{workLine(item)}</span>
                </span>
                {item.published ? null : (
                  <Chip size="sm" variant="soft" tone="neutral">
                    숨김
                  </Chip>
                )}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="등록한 현장이 없어요"
          description="설치 전과 설치 사진 두 장이면 등록할 수 있어요."
        />
      )}
      <Pager page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </AdminPage>
  )
}
