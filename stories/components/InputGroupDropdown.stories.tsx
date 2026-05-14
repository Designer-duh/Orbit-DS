import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupDropdown from '../../examples/input-group-dropdown'

const meta: Meta<typeof InputGroupDropdown> = {
  title: 'Components/InputGroup',
  component: InputGroupDropdown,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupDropdown>

export const Dropdown: Story = {}
