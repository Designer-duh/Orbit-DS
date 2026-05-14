import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleDisabled from '../../examples/toggle-disabled'

const meta: Meta<typeof ToggleDisabled> = {
  title: 'Components/Toggle',
  component: ToggleDisabled,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleDisabled>

export const Disabled: Story = {}
