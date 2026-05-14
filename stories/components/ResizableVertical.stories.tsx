import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ResizableVertical from '../../examples/resizable-vertical'

const meta: Meta<typeof ResizableVertical> = {
  title: 'Components/Resizable',
  component: ResizableVertical,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ResizableVertical>

export const Vertical: Story = {}
