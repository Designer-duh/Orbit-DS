import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ResizableDemo from '../../examples/resizable-demo'

const meta: Meta<typeof ResizableDemo> = {
  title: 'Components/Resizable',
  component: ResizableDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ResizableDemo>

export const Default: Story = {}
