import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BadgeSecondary from '../../examples/badge-secondary'

const meta: Meta<typeof BadgeSecondary> = {
  title: 'Components/Badge',
  component: BadgeSecondary,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BadgeSecondary>

export const Secondary: Story = {}
