import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ChartBarDemoAxis from '../../examples/chart-bar-demo-axis'

const meta: Meta<typeof ChartBarDemoAxis> = {
  title: 'Components/Chart',
  component: ChartBarDemoAxis,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ChartBarDemoAxis>

export const BarDemoAxis: Story = {}
