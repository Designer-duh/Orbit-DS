import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemAvatar from '../../examples/item-avatar'

const meta: Meta<typeof ItemAvatar> = {
  title: 'Components/Item',
  component: ItemAvatar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemAvatar>

export const Avatar: Story = {}
