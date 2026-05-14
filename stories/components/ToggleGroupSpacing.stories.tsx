import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleGroupSpacing from '../../examples/toggle-group-spacing'

const meta: Meta<typeof ToggleGroupSpacing> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupSpacing,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleGroupSpacing>

export const Spacing: Story = {}
