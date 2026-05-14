import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleGroupOutline from '../../examples/toggle-group-outline'

const meta: Meta<typeof ToggleGroupOutline> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupOutline,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleGroupOutline>

export const Outline: Story = {}
