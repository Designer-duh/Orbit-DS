import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemDropdown from '../../examples/item-dropdown'

const meta: Meta<typeof ItemDropdown> = {
  title: 'Components/Item',
  component: ItemDropdown,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemDropdown>

export const Dropdown: Story = {}
