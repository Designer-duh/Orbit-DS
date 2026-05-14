import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleGroupLg from '../../examples/toggle-group-lg'

const meta: Meta<typeof ToggleGroupLg> = {
  title: 'Components/ToggleGroup',
  component: ToggleGroupLg,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleGroupLg>

export const Lg: Story = {}
