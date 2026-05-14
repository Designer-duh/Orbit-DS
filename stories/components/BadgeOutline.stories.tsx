import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BadgeOutline from '../../examples/badge-outline'

const meta: Meta<typeof BadgeOutline> = {
  title: 'Components/Badge',
  component: BadgeOutline,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BadgeOutline>

export const Outline: Story = {}
