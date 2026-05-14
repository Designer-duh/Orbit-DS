import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ResizableDemoWithHandle from '../../examples/resizable-demo-with-handle'

const meta: Meta<typeof ResizableDemoWithHandle> = {
  title: 'Components/Resizable',
  component: ResizableDemoWithHandle,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ResizableDemoWithHandle>

export const DemoWithHandle: Story = {}
