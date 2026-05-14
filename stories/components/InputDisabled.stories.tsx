import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputDisabled from '../../examples/input-disabled'

const meta: Meta<typeof InputDisabled> = {
  title: 'Components/Input',
  component: InputDisabled,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputDisabled>

export const Disabled: Story = {}
