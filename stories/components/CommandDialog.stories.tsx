import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CommandDialog from '../../examples/command-dialog'

const meta: Meta<typeof CommandDialog> = {
  title: 'Components/Command',
  component: CommandDialog,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CommandDialog>

export const Dialog: Story = {}
