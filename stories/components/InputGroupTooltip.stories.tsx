import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupTooltip from '../../examples/input-group-tooltip'

const meta: Meta<typeof InputGroupTooltip> = {
  title: 'Components/InputGroup',
  component: InputGroupTooltip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupTooltip>

export const Tooltip: Story = {}
