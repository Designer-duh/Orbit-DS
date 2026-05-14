import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ScrollAreaHorizontalDemo from '../../examples/scroll-area-horizontal-demo'

const meta: Meta<typeof ScrollAreaHorizontalDemo> = {
  title: 'Components/ScrollArea',
  component: ScrollAreaHorizontalDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ScrollAreaHorizontalDemo>

export const HorizontalDemo: Story = {}
