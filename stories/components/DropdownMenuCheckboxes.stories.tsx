import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DropdownMenuCheckboxes from '../../examples/dropdown-menu-checkboxes'

const meta: Meta<typeof DropdownMenuCheckboxes> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenuCheckboxes,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DropdownMenuCheckboxes>

export const Checkboxes: Story = {}
