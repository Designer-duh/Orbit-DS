import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TooltipDemo from '../../examples/tooltip-demo'

const meta: Meta<typeof TooltipDemo> = {
  title: 'Components/Tooltip',
  component: TooltipDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TooltipDemo>

export const Default: Story = {}
