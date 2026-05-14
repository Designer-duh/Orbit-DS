import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import EmptyOutline from '../../examples/empty-outline'

const meta: Meta<typeof EmptyOutline> = {
  title: 'Components/Empty',
  component: EmptyOutline,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof EmptyOutline>

export const Outline: Story = {}
