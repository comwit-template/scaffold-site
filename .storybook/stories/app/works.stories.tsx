import { Suspense } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import WorksPage, { WorkList, WorkListSkeleton } from '../../../src/services/app/page/works'
import { work } from '../../mocks/api/app-work'

const meta = {
  id: 'app-works',
  title: '사용자/현장 기록',
  component: WorksPage,
  args: {
    children: (
      <Suspense fallback={<WorkListSkeleton />}>
        <WorkList />
      </Suspense>
    ),
  },
  parameters: { nextjs: { navigation: { pathname: '/works' } } },
} satisfies Meta<typeof WorksPage>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Loading: Story = {
  name: '불러오는 중',
  beforeEach: () => {
    work.findAll.mockImplementationOnce(() => new Promise(() => {}))
  },
}
export const Empty: Story = {
  name: '기록 없음',
  beforeEach: () => {
    work.findAll.mockResolvedValueOnce({ items: [], total: 0, page: 1, limit: 12, totalPages: 0 })
  },
}
