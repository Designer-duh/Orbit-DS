import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BadgeDestructive from '../../examples/badge-destructive'

const meta: Meta<typeof BadgeDestructive> = {
  title: 'Components/Badge',
  component: BadgeDestructive,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BadgeDestructive>

export const Destructive: Story = {}
