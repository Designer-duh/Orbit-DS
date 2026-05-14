import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ChartBarDemoLegend from '../../examples/chart-bar-demo-legend'

const meta: Meta<typeof ChartBarDemoLegend> = {
  title: 'Components/Chart',
  component: ChartBarDemoLegend,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ChartBarDemoLegend>

export const BarDemoLegend: Story = {}
