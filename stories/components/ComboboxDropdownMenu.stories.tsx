import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ComboboxDropdownMenu from '../../examples/combobox-dropdown-menu'

const meta: Meta<typeof ComboboxDropdownMenu> = {
  title: 'Components/Combobox',
  component: ComboboxDropdownMenu,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ComboboxDropdownMenu>

export const DropdownMenu: Story = {}
