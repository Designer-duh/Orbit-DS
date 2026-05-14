import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DropdownMenuDemo from '../../examples/dropdown-menu-demo'

const meta: Meta<typeof DropdownMenuDemo> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenuDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DropdownMenuDemo>

export const Default: Story = {}
