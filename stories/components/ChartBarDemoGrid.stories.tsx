import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ChartBarDemoGrid from '../../examples/chart-bar-demo-grid'

const meta: Meta<typeof ChartBarDemoGrid> = {
  title: 'Components/Chart',
  component: ChartBarDemoGrid,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ChartBarDemoGrid>

export const BarDemoGrid: Story = {}
