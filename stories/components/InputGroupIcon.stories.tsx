import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupIcon from '../../examples/input-group-icon'

const meta: Meta<typeof InputGroupIcon> = {
  title: 'Components/InputGroup',
  component: InputGroupIcon,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupIcon>

export const Icon: Story = {}
