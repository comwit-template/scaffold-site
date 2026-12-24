import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Page from '../../../src/services/app/page/home'

const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Changed: Story = {
  name: '크기를 바꾼 뒤',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: '층수 늘리기' }))
    await userEvent.click(canvas.getByRole('switch', { name: /가림막/ }))
    // (42 + 7.2) × 18 = 885.6
    await expect(canvas.getAllByRole('status').at(-1)).toHaveTextContent('약 890m²')
  },
}
