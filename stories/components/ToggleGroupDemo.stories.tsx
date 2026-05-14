import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleGroupDemo from '../../examples/toggle-group-demo'

const meta: Meta<typeof ToggleGroupDemo> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleGroupDemo>

export const Default: Story = {}
