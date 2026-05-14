import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ScrollAreaDemo from '../../examples/scroll-area-demo'

const meta: Meta<typeof ScrollAreaDemo> = {
  title: 'Components/ScrollArea',
  component: ScrollAreaDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ScrollAreaDemo>

export const Default: Story = {}
