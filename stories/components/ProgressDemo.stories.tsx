import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ProgressDemo from '../../examples/progress-demo'

const meta: Meta<typeof ProgressDemo> = {
  title: 'Components/Progress',
  component: ProgressDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ProgressDemo>

export const Default: Story = {}
