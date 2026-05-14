import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemLink from '../../examples/item-link'

const meta: Meta<typeof ItemLink> = {
  title: 'Components/Item',
  component: ItemLink,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemLink>

export const Link: Story = {}
