import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleGroupSingle from '../../examples/toggle-group-single'

const meta: Meta<typeof ToggleGroupSingle> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupSingle,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleGroupSingle>

export const Single: Story = {}
