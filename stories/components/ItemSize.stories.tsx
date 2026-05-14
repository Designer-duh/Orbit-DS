import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemSize from '../../examples/item-size'

const meta: Meta<typeof ItemSize> = {
  title: 'Components/Item',
  component: ItemSize,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemSize>

export const Size: Story = {}
