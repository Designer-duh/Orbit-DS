import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ChartBarDemoTooltip from '../../examples/chart-bar-demo-tooltip'

const meta: Meta<typeof ChartBarDemoTooltip> = {
  title: 'Components/Chart',
  component: ChartBarDemoTooltip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ChartBarDemoTooltip>

export const BarDemoTooltip: Story = {}
