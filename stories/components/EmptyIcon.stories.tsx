import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import EmptyIcon from '../../examples/empty-icon'

const meta: Meta<typeof EmptyIcon> = {
  title: 'Components/Empty',
  component: EmptyIcon,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof EmptyIcon>

export const Icon: Story = {}
