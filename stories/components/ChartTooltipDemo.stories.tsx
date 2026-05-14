import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ChartTooltipDemo from '../../examples/chart-tooltip-demo'

const meta: Meta<typeof ChartTooltipDemo> = {
  title: 'Components/Chart',
  component: ChartTooltipDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ChartTooltipDemo>

export const TooltipDemo: Story = {}
