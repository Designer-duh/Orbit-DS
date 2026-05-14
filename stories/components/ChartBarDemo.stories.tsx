import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ChartBarDemo from '../../examples/chart-bar-demo'

const meta: Meta<typeof ChartBarDemo> = {
  title: 'Components/Chart',
  component: ChartBarDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ChartBarDemo>

export const BarDemo: Story = {}
