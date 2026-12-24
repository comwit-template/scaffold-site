import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/work-detail'

const meta = {
  id: 'app-work-detail',
  title: '사용자/현장 상세',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/works/shop', segments: [['id', 'shop']] } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Inside: Story = {
  name: '건물 둘레가 아닌 현장',
  parameters: { nextjs: { navigation: { pathname: '/works/factory', segments: [['id', 'factory']] } } },
}
