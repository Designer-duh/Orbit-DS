import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ComboboxPopover from '../../examples/combobox-popover'

const meta: Meta<typeof ComboboxPopover> = {
  title: 'Components/Combobox',
  component: ComboboxPopover,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ComboboxPopover>

export const Popover: Story = {}
