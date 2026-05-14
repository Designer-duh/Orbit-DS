import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CommandDemo from '../../examples/command-demo'

const meta: Meta<typeof CommandDemo> = {
  title: 'Components/Command',
  component: CommandDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CommandDemo>

export const Default: Story = {}
