import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/scaffold'
import { site } from '../../mocks/api/admin-site'

const meta = {
  id: 'admin-scaffold',
  title: '어드민/세워 보기',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.scaffold } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Wrong: Story = {
  name: '여유 폭을 비웠을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.clear(await canvas.findByRole('textbox', { name: /여유 폭/ }))
    await userEvent.click(canvas.getAllByRole('button', { name: '저장' })[0])
    await expect((await canvas.findAllByText('여유 폭을 적어 주세요.'))[0]).toBeVisible()
    await expect(site.save).not.toHaveBeenCalled()
  },
}
