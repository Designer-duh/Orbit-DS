import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemVariant from '../../examples/item-variant'

const meta: Meta<typeof ItemVariant> = {
  title: 'Components/Item',
  component: ItemVariant,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemVariant>

export const Variant: Story = {}
