import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ContextMenuDemo from '../../examples/context-menu-demo'

const meta: Meta<typeof ContextMenuDemo> = {
  title: 'Components/ContextMenu',
  component: ContextMenuDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ContextMenuDemo>

export const Default: Story = {}
