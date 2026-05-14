import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DropdownMenuDialog from '../../examples/dropdown-menu-dialog'

const meta: Meta<typeof DropdownMenuDialog> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenuDialog,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DropdownMenuDialog>

export const Dialog: Story = {}
