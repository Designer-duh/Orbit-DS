import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DropdownMenuRadioGroup from '../../examples/dropdown-menu-radio-group'

const meta: Meta<typeof DropdownMenuRadioGroup> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenuRadioGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DropdownMenuRadioGroup>

export const RadioGroup: Story = {}
