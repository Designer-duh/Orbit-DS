import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import HoverCardDemo from '../../examples/hover-card-demo'

const meta: Meta<typeof HoverCardDemo> = {
  title: 'Components/HoverCard',
  component: HoverCardDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof HoverCardDemo>

export const Default: Story = {}
