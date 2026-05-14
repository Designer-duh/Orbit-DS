import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupDropdown from '../../examples/button-group-dropdown'

const meta: Meta<typeof ButtonGroupDropdown> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupDropdown,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupDropdown>

export const Dropdown: Story = {}
