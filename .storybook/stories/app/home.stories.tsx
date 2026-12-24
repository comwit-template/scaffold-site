import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { areaLabel, measure } from '../../../src/lib/site'
import { sampleData } from '../../../src/lib/sample-site'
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
    const { scaffold } = sampleData.content
    const { area } = measure({ ...scaffold.start, floors: scaffold.start.floors + 1 }, scaffold)
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: '층수 늘리기' }))
    await userEvent.click(canvas.getByRole('switch', { name: /가림막/ }))
    await expect(canvas.getAllByRole('status').at(-1)).toHaveTextContent(areaLabel(area))
  },
}
