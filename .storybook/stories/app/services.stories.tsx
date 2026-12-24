import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/services'

const meta = {
  id: 'app-services',
  title: '사용자/설치 종류',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/services' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
