import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import PopoverDemo from '../../examples/popover-demo'

const meta: Meta<typeof PopoverDemo> = {
  title: 'Components/Popover',
  component: PopoverDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof PopoverDemo>

export const Default: Story = {}
