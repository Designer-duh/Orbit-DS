import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemHeader from '../../examples/item-header'

const meta: Meta<typeof ItemHeader> = {
  title: 'Components/Item',
  component: ItemHeader,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemHeader>

export const Header: Story = {}
