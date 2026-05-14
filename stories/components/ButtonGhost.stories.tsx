import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGhost from '../../examples/button-ghost'

const meta: Meta<typeof ButtonGhost> = {
  title: 'Components/Button',
  component: ButtonGhost,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGhost>

export const Ghost: Story = {}
