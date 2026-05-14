import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleGroupDisabled from '../../examples/toggle-group-disabled'

const meta: Meta<typeof ToggleGroupDisabled> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupDisabled,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleGroupDisabled>

export const Disabled: Story = {}
