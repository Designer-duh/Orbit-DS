import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ResizableHandle from '../../examples/resizable-handle'

const meta: Meta<typeof ResizableHandle> = {
  title: 'Components/Resizable',
  component: ResizableHandle,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ResizableHandle>

export const Handle: Story = {}
