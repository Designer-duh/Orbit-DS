import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BadgeDemo from '../../examples/badge-demo'

const meta: Meta<typeof BadgeDemo> = {
  title: 'Components/Badge',
  component: BadgeDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BadgeDemo>

export const Default: Story = {}
