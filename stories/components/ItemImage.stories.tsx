import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemImage from '../../examples/item-image'

const meta: Meta<typeof ItemImage> = {
  title: 'Components/Item',
  component: ItemImage,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemImage>

export const Image: Story = {}
