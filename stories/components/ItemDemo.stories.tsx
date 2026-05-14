import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ItemDemo from '../../examples/item-demo'

const meta: Meta<typeof ItemDemo> = {
  title: 'Components/Item',
  component: ItemDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ItemDemo>

export const Default: Story = {}
