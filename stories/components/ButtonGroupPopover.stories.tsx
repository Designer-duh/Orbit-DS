import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupPopover from '../../examples/button-group-popover'

const meta: Meta<typeof ButtonGroupPopover> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupPopover,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupPopover>

export const Popover: Story = {}
