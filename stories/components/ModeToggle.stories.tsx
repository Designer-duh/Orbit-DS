import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ModeToggle from '../../examples/mode-toggle'

const meta: Meta<typeof ModeToggle> = {
  title: 'Components/Mode',
  component: ModeToggle,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ModeToggle>

export const Toggle: Story = {}
