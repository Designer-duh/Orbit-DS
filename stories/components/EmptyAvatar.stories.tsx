import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import EmptyAvatar from '../../examples/empty-avatar'

const meta: Meta<typeof EmptyAvatar> = {
  title: 'Components/Empty',
  component: EmptyAvatar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof EmptyAvatar>

export const Avatar: Story = {}
