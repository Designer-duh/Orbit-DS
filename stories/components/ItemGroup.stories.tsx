import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemGroup from '../../examples/item-group'

const meta: Meta<typeof ItemGroup> = {
  title: 'Components/Item',
  component: ItemGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemGroup>

export const Group: Story = {}
