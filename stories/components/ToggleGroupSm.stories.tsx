import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleGroupSm from '../../examples/toggle-group-sm'

const meta: Meta<typeof ToggleGroupSm> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupSm,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleGroupSm>

export const Sm: Story = {}
