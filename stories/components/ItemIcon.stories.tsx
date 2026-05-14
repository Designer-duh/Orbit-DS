import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemIcon from '../../examples/item-icon'

const meta: Meta<typeof ItemIcon> = {
  title: 'Components/Item',
  component: ItemIcon,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemIcon>

export const Icon: Story = {}
